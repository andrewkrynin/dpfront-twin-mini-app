import { useStripe } from '@dpfront/core/hooks';
import { Badge } from '@dpfront/ui';
import { Button, Card } from '@dpfront/ui/index';
import { Check } from 'lucide-react';
import { toast } from 'sonner';

import { useState } from 'react';

import getStripe from '@/utils/get-stripejs';

export default function PricingTab() {
  const [billingMode, setBillingMode] = useState<'monthly' | 'annual'>('annual');
  const [currentPlan, setCurrentPlan] = useState('free');
  const [loading, setLoading] = useState<string | null>(null);
  const { createCheckoutSession } = useStripe(null);

  const handleBillingModeChange = (mode: 'monthly' | 'annual') => {
    setBillingMode(mode);
  };

  const handleSubscribe = async (planId: string) => {
    if (planId === 'free') return;

    setLoading(planId);

    try {
      // Create checkout session using service
      const result = await createCheckoutSession(planId, 'user-id', {
        mode: 'subscription',
        successUrl: `${window.location.origin}/billing/payment-result?success=true&session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/billing/payment-result?canceled=true`,
      });

      if (!result.ok) {
        toast.error('Failed to create checkout session');
        return;
      }

      // Use direct redirect to Stripe Checkout URL
      if (result.data.url) {
        window.location.href = result.data.url;
      } else {
        // Fallback to sessionId method if URL is not available
        const stripe = await getStripe();
        const { error: stripeError } = await stripe!.redirectToCheckout({
          sessionId: result.data.sessionId,
        });

        if (stripeError) {
          toast.error(stripeError.message);
        }
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong');
    } finally {
      setLoading(null);
    }
  };

  const pricingPlans = [
    {
      id: 'free',
      name: 'Starter',
      price: 'Free',
      features: ['Venenatis viverra', 'Sit odiam consequat lorem', 'Interdum'],
      buttonText: 'Current',
      isCurrent: currentPlan === 'free',
    },
    {
      id: 'builder',
      name: 'Builder',
      price: billingMode === 'annual' ? '$49' : '$59',
      period: '/month',
      features: ['Venenatis viverra', 'Urna ridiculus sed at sollicitudin', 'Metus sollicitudin'],
      buttonText: 'Get Started',
      isCurrent: currentPlan === 'builder',
      isPopular: true,
    },
    {
      id: 'scaler',
      name: 'Scaler',
      price: billingMode === 'annual' ? '$199' : '$299',
      period: '/month',
      features: ['Eu tincidunt ut id nisl rhoncus', 'Pellentesque eque', 'Eros sollicitudin'],
      buttonText: 'Get Started',
      isCurrent: currentPlan === 'scaler',
    },
  ];

  return (
    <div className="p-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">
          Launch in minutes. Amplify your reach, influence and income
        </h2>
        <div className="flex items-center justify-center gap-4 mt-6">
          <Button
            variant={billingMode === 'monthly' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleBillingModeChange('monthly')}
          >
            Monthly
          </Button>
          <Button
            variant={billingMode === 'annual' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleBillingModeChange('annual')}
          >
            Annual
            <Badge className="ml-2 bg-purple-800 text-white">Save up to 20%</Badge>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pricingPlans.map(plan => (
          <Card
            key={plan.name}
            className={`p-6 relative ${plan.isPopular ? 'border-primary' : ''}`}
          >
            {plan.isPopular && (
              <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-purple-600">
                User choice
              </Badge>
            )}

            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
              <p className="text-xs text-muted-foreground mb-4">
                Create your Digital Mind.
                <br />
                say more than a website can
              </p>
              <div className="text-3xl font-bold">
                {plan.price}
                {plan.period && (
                  <span className="text-lg text-muted-foreground">{plan.period}</span>
                )}
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {plan.features.map(feature => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <Check className="w-4 h-4 text-green-500" />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              className={`w-full ${plan.isCurrent ? 'bg-muted text-muted-foreground' : 'bg-purple-600 hover:bg-purple-700'}`}
              disabled={plan.isCurrent || loading === plan.id}
              onClick={() => handleSubscribe(plan.id)}
            >
              {loading === plan.id ? 'Loading...' : plan.buttonText}
            </Button>

            {/* Plan details sections remain the same */}
            {plan.name === 'Starter' && (
              <div className="mt-4 space-y-1 text-xs text-muted-foreground">
                <p>• Sem dictum gravida habitant</p>
                <p>• Id lacus elementum dui egestas</p>
                <p>• Libero vivamus sed sit sed</p>
                <p>• Ut mollit vitae adipiscing</p>
              </div>
            )}

            {plan.name === 'Builder' && (
              <div className="mt-4 space-y-1 text-xs text-muted-foreground">
                <p>• Vitae cursus at pretium</p>
                <p>• Elementum in facilibus sit</p>
                <p>• Aliquet duis purus sit duis amet</p>
                <p>• Adipiscing congue lacus ut cursus</p>
                <p>• Odio orci convallis lacus molestie</p>
                <p>• Ullamcorper lectus euismod velit</p>
              </div>
            )}

            {plan.name === 'Scaler' && (
              <div className="mt-4 space-y-1 text-xs text-muted-foreground">
                <p>• Faucibus amet morbi nisl viverra</p>
                <p>• Vel eros elit nunc lorem id</p>
                <p>• Facilisis consectetur at</p>
                <p>• Velit fermentum malesuada finibus</p>
                <p>• Interdum sollicitudin mollis arcu</p>
                <p>• Sit orci nulla posuere aliquet enim</p>
                <p>• Volutpat ipsum pulvinar tortor et</p>
                <p>• Habitasse velit viverra eu</p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
