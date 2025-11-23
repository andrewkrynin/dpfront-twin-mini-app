'use client';

import { useStripe } from "@dpfront/core/hooks";
import { StripeSubscription } from "@dpfront/core/services";
import { Button } from "@dpfront/ui/components/button";

interface DetailedSubscriptionData {
    id: string;
    status: string;
    planName?: string;
    items?: Array<{
        price: {
            amount: number;
            interval: string;
        };
    }>;
    metadata?: {
        price?: {
            features?: string;
            nickname?: string;
        };
    };
    stripeSubscription?: {
        items?: {
            data?: Array<{
                current_period_end?: number;
                current_period_start?: number;
            }>;
        };
    };
    stripeCustomer?: {
        email?: string;
    };
    paymentMethod?: {
        card?: {
            last4: string;
            brand: string;
        };
    };
}
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@dpfront/ui/components/card";
import { Badge } from "@dpfront/ui/components/badge";
import { Separator } from "@dpfront/ui/components/separator";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@dpfront/ui/components/dialog";
import { Calendar, CreditCard, Settings, X, CheckCircle, AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";

export const AccountSettings = () => {
    const { getSubscription, cancelSubscription } = useStripe(null);
    const [detailedSubscription, setDetailedSubscription] = useState<DetailedSubscriptionData | null>(null);
    const [isLoadingDetailedSubscription, setIsLoadingDetailedSubscription] = useState(false);

    const subscription = getSubscription.data?.subscription;
    const isLoading = getSubscription.isLoading;

    // Fetch detailed subscription info from the API
    useEffect(() => {
        const fetchSubscriptionDetails = async () => {
            if (subscription?.stripeSubscriptionId) {
                setIsLoadingDetailedSubscription(true);
                try {
                    const response = await fetch('/api/billing/subscription-details', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            subscriptionId: subscription.stripeSubscriptionId,
                            customerId: subscription.stripeCustomerId,
                            priceId: subscription.stripePriceId,
                            productId: subscription.stripeProductId
                        })
                    });

                    const result = await response.json();
                    console.log('Subscription details from API:', result);

                    if (result.success) {
                        setDetailedSubscription(result.data);
                    }
                } catch (error) {
                    console.error('Error fetching subscription details:', error);
                } finally {
                    setIsLoadingDetailedSubscription(false);
                }
            } else if (subscription === null) {
                // If subscription is explicitly null (not loading), clear detailed subscription
                setDetailedSubscription(null);
                setIsLoadingDetailedSubscription(false);
            }
        };

        fetchSubscriptionDetails();
    }, [subscription?.stripeSubscriptionId]);

    const formatDate = (date: string | Date) => {
        return new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
    };

    const formatAmount = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(amount / 100);
    };

    const getPlanName = () => {
        if (detailedSubscription?.planName) {
            return detailedSubscription.planName;
        }
        if (detailedSubscription?.metadata?.price?.nickname) {
            return detailedSubscription.metadata.price.nickname;
        }
        return "Custom Plan";
    };

    const getPlanFeatures = () => {
        if (detailedSubscription?.metadata?.price?.features) {
            return detailedSubscription.metadata.price.features.split(', ');
        }
        return ["Standard features included"];
    };

    const getPlanAmount = () => {
        return detailedSubscription?.items?.[0]?.price?.amount || 0;
    };

    const getPlanInterval = () => {
        return detailedSubscription?.items?.[0]?.price?.interval || 'month';
    };

    const getCurrentPeriodEnd = () => {
        const item = detailedSubscription?.stripeSubscription?.items?.data?.[0];
        return item?.current_period_end ? new Date(item.current_period_end * 1000) : null;
    };

    const getCurrentPeriodStart = () => {
        const item = detailedSubscription?.stripeSubscription?.items?.data?.[0];
        return item?.current_period_start ? new Date(item.current_period_start * 1000) : null;
    };

    const getStatusBadge = (status: string) => {
        switch (status.toLowerCase()) {
            case 'active':
                return <Badge variant="secondary" className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Active</Badge>;
            case 'canceled':
            case 'cancelled':
                return <Badge variant="destructive"><X className="w-3 h-3 mr-1" />Cancelled</Badge>;
            case 'past_due':
                return <Badge variant="destructive"><AlertTriangle className="w-3 h-3 mr-1" />Past Due</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const handleCancelSubscription = async () => {
        if (!detailedSubscription?.id) return;
        
        try {
            await cancelSubscription.mutateAsync();
            // Subscription data will be automatically refetched due to query invalidation in the hook
        } catch (error) {
            console.error('Error cancelling subscription:', error);
        }
    };

    const handleManageBilling = async () => {
        // TODO: Implement billing portal
    };

    const handleChangePlan = () => {
        window.open('/billing', '_blank');
    };

    if (isLoading || isLoadingDetailedSubscription) {
        return (
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-medium">Account Settings</h3>
                    <p className="text-sm text-muted-foreground">Manage your subscription and billing information</p>
                </div>
                <div className="animate-pulse space-y-4">
                    <Card>
                        <CardHeader>
                            <div className="h-6 bg-gray-200 rounded w-1/3 mb-2"></div>
                            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="h-24 bg-gray-200 rounded"></div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <div className="h-6 bg-gray-200 rounded w-1/4 mb-2"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="h-32 bg-gray-200 rounded"></div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    if (!subscription || (!detailedSubscription && !isLoadingDetailedSubscription)) {
        return (
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-medium">Account Settings</h3>
                    <p className="text-sm text-muted-foreground">Manage your subscription and billing information</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>No Active Subscription</CardTitle>
                        <CardDescription>You don't have an active subscription.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleChangePlan}>
                            View Plans
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Account Settings</h3>
                <p className="text-sm text-muted-foreground">Manage your subscription and billing information</p>
            </div>

            {/* Current Plan Card */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <CreditCard className="w-5 h-5" />
                                {getPlanName()}
                            </CardTitle>
                            <CardDescription>
                                Your plan will automatically renew on {getCurrentPeriodEnd() ? formatDate(getCurrentPeriodEnd()!) : 'N/A'}
                            </CardDescription>
                        </div>
                        {detailedSubscription && getStatusBadge(detailedSubscription.status)}
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-3">
                        <div className="text-sm">
                            <strong>Plan includes:</strong>
                        </div>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            {getPlanFeatures().map((feature: string, index: number) => (
                                <li key={index} className="flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                </CardContent>
            </Card>

            {/* Billing Information Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5" />
                        Billing
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm font-medium">Current Period</p>
                            <p className="text-sm text-muted-foreground">
                                {getCurrentPeriodStart() ? formatDate(getCurrentPeriodStart()!) : 'N/A'} - {getCurrentPeriodEnd() ? formatDate(getCurrentPeriodEnd()!) : 'N/A'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm font-medium">Amount</p>
                            <p className="text-sm text-muted-foreground">
                                {formatAmount(getPlanAmount())} per {getPlanInterval()}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm font-medium">Customer Email</p>
                            <p className="text-sm text-muted-foreground">
                                {detailedSubscription?.stripeCustomer?.email || 'N/A'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm font-medium">Payment Method</p>
                            <p className="text-sm text-muted-foreground">
                                {detailedSubscription?.paymentMethod?.card ?
                                    `**** **** **** ${detailedSubscription.paymentMethod.card.last4} (${detailedSubscription.paymentMethod.card.brand.toUpperCase()})`
                                    : 'N/A'
                                }
                            </p>
                        </div>
                    </div>

                    <Separator />

                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                            variant="outline"
                            onClick={handleManageBilling}
                            className="flex items-center gap-2"
                        >
                            <Settings className="w-4 h-4" />
                            Manage Billing
                        </Button>

                        <Button
                            variant="outline"
                            onClick={handleChangePlan}
                            className="flex items-center gap-2"
                        >
                            <CreditCard className="w-4 h-4" />
                            Change Plan
                        </Button>

                        <p className="text-xs text-muted-foreground self-center">
                            Need help with billing? <a href="mailto:Support@doppelgangers.ai" className="text-blue-600 hover:underline">Contact support</a>
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Cancel Subscription Card */}
            <Card>
                <CardHeader>
                    <CardTitle>Cancel Subscription</CardTitle>
                    <CardDescription>
                        You can cancel your subscription at any time. Your access will continue until the end of your current billing period.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="destructive" className="flex items-center gap-2">
                                <X className="w-4 h-4" />
                                Cancel
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Cancel Subscription</DialogTitle>
                                <DialogDescription>
                                    Are you sure you want to cancel your subscription? Your access will continue until {getCurrentPeriodEnd() ? formatDate(getCurrentPeriodEnd()!) : 'N/A'}, and you won't be charged again.
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter className="gap-2">
                                <DialogClose asChild>
                                    <Button variant="outline">
                                        Keep Subscription
                                    </Button>
                                </DialogClose>
                                <Button
                                    variant="destructive"
                                    onClick={handleCancelSubscription}
                                    disabled={cancelSubscription.isPending}
                                >
                                    {cancelSubscription.isPending ? "Cancelling..." : "Cancel Subscription"}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
        </div>
    );
}