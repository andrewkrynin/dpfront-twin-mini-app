'use client';

import { useStripe as useStripeCore } from '@dpfront/core/hooks';
import { stripeService } from '@dpfront/core/services';
import { Badge } from '@dpfront/ui/components/badge';
import { Button } from '@dpfront/ui/components/button';
import { Card } from '@dpfront/ui/components/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@dpfront/ui/components/tabs';
import { ArrowLeft, Check, Crown, Star, X, Zap } from 'lucide-react';
import { toast } from 'sonner';
import type Stripe from 'stripe';

import { useEffect, useMemo, useState } from 'react';

import { useRouter } from 'next/navigation';

import { SubscriptionCard } from '@/features/billing';
import { CreditsCard } from '@/features/billing/components/CreditsCard';
import { useUserStore } from '@/hooks';
import getStripe from '@/utils/get-stripejs';

// Feature flag to control yearly plans visibility
const SHOW_YEARLY_PLANS = false;

const getSubscriptionFeatures = (price: Stripe.Price) => {
  return price.metadata?.features?.split(',') || [];
};

export default function BillingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);
  const [prices, setPrices] = useState<Stripe.Price[]>([]);
  const [activeTab, setActiveTab] = useState<'subscriptions' | 'payg'>('subscriptions');
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('month');
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Ensure monthly billing when yearly plans are hidden
  useEffect(() => {
    if (!SHOW_YEARLY_PLANS && billingInterval === 'year') {
      setBillingInterval('month');
    }
  }, [billingInterval]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoadingData(true);
        const res = await fetch(
          `/api/billing/products?productId=${process.env.NEXT_PUBLIC_STRIPE_PRODUCT_ID}`
        );
        if (!res.ok) throw new Error('Failed to load product');
        const data = await res.json();
        setPrices(data.prices || []);
      } catch (e: any) {
        console.error(e);
        toast.error('Failed to load pricing');
      } finally {
        setIsLoadingData(false);
      }
    };
    fetchData();
  }, []);

  const subscriptionPrices = useMemo(() => prices.filter(p => p.type === 'recurring'), [prices]);
  const paygPrices = useMemo(
    () => prices.filter(p => p.type === 'one_time' || !p.recurring),
    [prices]
  );

  const formatMoney = (amount?: number | null, currency?: string) => {
    if (amount == null) return '—';
    try {
      const value = amount / 100;
      const isWholeNumber = value % 1 === 0;

      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: (currency || 'USD').toUpperCase(),
        minimumFractionDigits: isWholeNumber ? 0 : 2,
        maximumFractionDigits: isWholeNumber ? 0 : 2,
      }).format(value);
    } catch {
      const value = amount / 100;
      const isWholeNumber = value % 1 === 0;
      return `$${isWholeNumber ? value.toFixed(0) : value.toFixed(2)}`;
    }
  };

  const intervalLabel = (p: Stripe.Price) => {
    if (!p.recurring) return 'one-time';
    const count = p.recurring.interval_count || 1;
    const base = p.recurring.interval;
    if (count === 1) return base;
    return `${count} ${base}${count > 1 ? 's' : ''}`;
  };

  const subscriptionsForUI = useMemo(() => {
    const filtered = subscriptionPrices.filter(p => p.recurring?.interval === billingInterval);
    return [...filtered].sort((a, b) => (a.unit_amount || 0) - (b.unit_amount || 0));
  }, [subscriptionPrices, billingInterval]);

  const paygForUI = useMemo(() => {
    return [...paygPrices].sort((a, b) => (a.unit_amount || 0) - (b.unit_amount || 0));
  }, [paygPrices]);

  const popularSubscriptionId = useMemo(() => {
    if (subscriptionsForUI.length >= 3) return subscriptionsForUI[1]?.id;
    return subscriptionsForUI[0]?.id;
  }, [subscriptionsForUI]);

  const popularPaygId = useMemo(() => {
    if (paygForUI.length >= 3) return paygForUI[1]?.id;
    return paygForUI[0]?.id;
  }, [paygForUI]);

  // Utility functions for real data
  const getPointsAmount = (price: Stripe.Price) => {
    return price.transform_quantity?.divide_by || 0;
  };

  const getTotalPointsAmount = (price: Stripe.Price) => {
    const basePoints = getPointsAmount(price);
    if (price.metadata?.total) {
      return parseInt(price.metadata.total, 10) || basePoints;
    }
    return basePoints;
  };

  const getPricePerPoint = (price: Stripe.Price) => {
    const amount = price.unit_amount || 0;
    const points = getPointsAmount(price);
    if (points === 0) return 0;
    return amount / 100 / points;
  };

  const getPricePer100Points = (price: Stripe.Price) => {
    const pricePerPoint = getPricePerPoint(price);
    return pricePerPoint * 100;
  };

  const user = useUserStore(state => state.user);

  const startCheckout = async (priceId: string, mode: 'subscription' | 'payment') => {
    if (!user?.id) return;

    try {
      setLoading(priceId);
      const result = await stripeService.createCheckoutSession(priceId, user.id, {
        mode,
        successUrl: `${window.location.origin}/billing/payment-result?success=true&session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/billing/payment-result?canceled=true`,
      });

      if (!result.success) throw new Error(result.message || 'Failed to create checkout session');

      // Use direct redirect to Stripe Checkout URL
      if (result.data.url) {
        window.location.href = result.data.url;
      } else {
        // Fallback to sessionId method if URL is not available
        const stripe = await getStripe();
        const { error: redirectError } = await stripe!.redirectToCheckout({
          sessionId: result.data.sessionId,
        });
        if (redirectError) throw redirectError;
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || 'Checkout failed');
    } finally {
      setLoading(null);
    }
  };

  if (isLoadingData) {
    return (
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50">
        <div className="absolute top-4 left-4">
          <Button
            variant="ghost"
            className="text-white hover:text-white"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </Button>
        </div>
        <div className="flex flex-col items-center justify-center min-h-screen space-y-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-purple-200 dark:border-purple-800 rounded-full animate-spin">
              <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-purple-600 rounded-full animate-spin"></div>
            </div>
          </div>
          <div className="text-center space-y-3 max-w-md">
            <h3 className="text-xl font-semibold">Loading pricing plans...</h3>
            <p className="text-muted-foreground text-base">
              Please wait while we fetch the latest pricing information
            </p>
            <div className="flex items-center justify-center gap-1 mt-4">
              <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-start p-4">
        <Button
          variant="ghost"
          className="text-white hover:text-white"
          onClick={() => router.back()}
        >
          <ArrowLeft className="w-4 h-4" /> Go Back
        </Button>
      </div>
      <div className="max-w-[1200px] mx-auto flex-1 p-6 overflow-auto">
        {prices.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">No pricing plans available</h3>
              <p className="text-muted-foreground">
                Please try refreshing the page or contact support
              </p>
              <Button onClick={() => window.location.reload()} variant="outline" className="mt-4">
                <Star className="w-4 h-4 mr-2" />
                Refresh Page
              </Button>
            </div>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={(v: any) => setActiveTab(v)}>
            {activeTab === 'subscriptions' && (
              <div
                className="mb-[40px] box-border content-stretch flex flex-col gap-2 items-center justify-start leading-[0] p-0 relative w-full text-center"
                id="subscriptions-header"
              >
                <div className="font-bold relative shrink-0 text-[#ffffff] text-[36px] w-full">
                  <p className="leading-[normal] mb-0">
                    <span className="font-normal">Choose</span>
                    <span> </span>
                    <span className="font-bold italic text-[#AF6EFF]">Your Plan</span>
                  </p>
                </div>
                <div className="font-normal leading-[normal] relative shrink-0 text-[#6d859b] text-[16px] w-full">
                  <p className="block leading-[normal] mb-0">
                    Unlock the full potential of your X account with our subscription plans.
                  </p>
                  <p className="block leading-[normal] mb-0"></p>
                </div>
              </div>
            )}
            {activeTab === 'payg' && (
              <div
                className="mb-[40px] box-border content-stretch flex flex-col font-normal gap-2 items-center justify-start leading-[0] p-0 relative w-full text-center"
                id="payg-header"
              >
                <div className="relative shrink-0 text-[#ffffff] text-[36px] w-full">
                  <p className="block leading-[normal] mb-0">Pay as you go</p>
                </div>
                <div className="leading-[normal] relative shrink-0 text-[#6d859b] text-[16px] w-full">
                  <p className="block mb-0">Flexible point packages with no monthly commitment.</p>
                  <p className="block mb-0">Perfect for getting started or scaling up.</p>
                </div>
              </div>
            )}
            <TabsList className="grid w-full max-w-[370px] mx-auto grid-cols-2 mb-6 h-11 p-0 bg-[#161424] rounded-full border-0">
              <TabsTrigger
                value="subscriptions"
                className="h-11 rounded-full border font-space-grotesk text-lg font-normal text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-400 data-[state=active]:to-violet-900 data-[state=active]:text-white data-[state=inactive]:bg-[#161424] transition-all duration-200"
              >
                Subscriptions
              </TabsTrigger>
              <TabsTrigger
                value="payg"
                className="h-11 rounded-full border font-space-grotesk text-lg font-normal text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-violet-400 data-[state=active]:to-violet-900 data-[state=active]:text-white data-[state=active]:border data-[state=active]:border-[#F3F4FF] data-[state=inactive]:bg-[#161424] transition-all duration-200"
              >
                Pay as you go
              </TabsTrigger>
            </TabsList>

            <TabsContent value="subscriptions" className="space-y-6">
              {SHOW_YEARLY_PLANS && (
                <div className="flex items-center justify-center gap-3 mb-8">
                  <Button
                    variant={billingInterval === 'month' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setBillingInterval('month')}
                    className="px-6"
                  >
                    Monthly
                  </Button>
                  <Button
                    variant={billingInterval === 'year' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setBillingInterval('year')}
                    className="px-6"
                  >
                    Annual
                    <span className="ml-2">
                      <Badge className="bg-purple-800 text-white">Save up to 20%</Badge>
                    </span>
                  </Button>
                </div>
              )}
              {subscriptionsForUI.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4 col-span-full">
                  <div className="text-center space-y-2">
                    <Zap className="w-8 h-8 mx-auto text-muted-foreground" />
                    <h3 className="text-lg font-semibold">No subscription plans available</h3>
                    <p className="text-muted-foreground">
                      Check back later for subscription options
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
                  {subscriptionsForUI.map((p, index) => {
                    const points = getTotalPointsAmount(p);
                    const pricePerPoint = getPricePerPoint(p);

                    return (
                      <SubscriptionCard
                        key={p.id}
                        title={p?.metadata?.nickname || 'Plan'}
                        price={formatMoney(p?.unit_amount, p?.currency)}
                        pricePer100={`$${(pricePerPoint * 100).toFixed(2)} per 100 Points`}
                        period={intervalLabel(p)}
                        creditsPerMonth={points}
                        features={getSubscriptionFeatures(p)}
                        promo={`${p.metadata?.promo} points`}
                        isLoading={loading === p.id}
                        onSubscribe={() => startCheckout(p.id, 'subscription')}
                        isBest={p.metadata?.isBest === 'true'}
                      />
                    );
                  })}
                </div>
              )}
            </TabsContent>

            <TabsContent value="payg" className="space-y-6">
              {paygForUI.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
                  <div className="text-center space-y-2">
                    <Star className="w-8 h-8 mx-auto text-muted-foreground" />
                    <h3 className="text-lg font-semibold text-white">
                      No point packages available
                    </h3>
                    <p className="text-[#6d859b] max-w-sm">
                      Check back later for pay-as-you-go options
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
                  {paygForUI.map((p, index) => {
                    const points = getTotalPointsAmount(p);
                    const price = formatMoney(p.unit_amount, p.currency);
                    const bonusPoints = p.metadata?.bonusPoints || '';

                    return (
                      <>
                        <CreditsCard
                          key={p.id}
                          isLoading={loading === p.id}
                          points={points}
                          price={price}
                          bonusPoints={bonusPoints}
                          onPurchase={() => startCheckout(p.id, 'payment')}
                        />
                      </>
                    );
                  })}
                </div>
              )}
            </TabsContent>
          </Tabs>
        )}

        {/* Footer with contact link */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="text-center">
            <p className="text-muted-foreground mb-3">Need higher tier?</p>
            <Button variant="outline" asChild>
              <a href="mailto:support@dpfront.com" className="inline-flex items-center gap-2">
                Contact us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
