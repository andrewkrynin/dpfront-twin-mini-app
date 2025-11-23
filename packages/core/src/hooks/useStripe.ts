import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { stripeService } from '../services/stripe.service';

export const useStripe = (stripeSessionId: string | null) => {
  const queryClient = useQueryClient();
  
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['stripeVerifySession', stripeSessionId],
    queryFn: () => {
      if (!stripeSessionId) {
        return null;
      }
      return stripeService.verifySession(stripeSessionId);
    },
    enabled: !!stripeSessionId,
  });

  const createCheckoutSession = async (
    priceId: string,
    userId: string | number,
    options?: {
      mode?: 'payment' | 'subscription';
      customerId?: string;
      successUrl?: string;
      cancelUrl?: string;
    }
  ) => {
    return stripeService.createCheckoutSession(priceId, userId, options);
  };

  const getSubscription = useQuery({
    queryKey: ['stripeSubscription'],
    queryFn: () => stripeService.getSubscription(),
  });

  const cancelSubscription = useMutation({
    mutationFn: () => stripeService.cancelSubscription(),
    onSuccess: () => {
      // Invalidate and refetch subscription data after successful cancellation
      queryClient.invalidateQueries({ queryKey: ['stripeSubscription'] });
    },
  });

  return {
    data,
    isLoading,
    error,
    refetch,
    createCheckoutSession,
    getSubscription,
    stripeService,
    cancelSubscription,
  };
};
