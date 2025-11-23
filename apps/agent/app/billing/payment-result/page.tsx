'use client';

import { useStripe } from '@dpfront/core/hooks';
import { Button, Card } from '@dpfront/ui';
import { CheckCircle, Loader2, XCircle } from 'lucide-react';
import { toast } from 'sonner';

import { useCallback, useEffect, useMemo, useState } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

type PaymentStatus = 'loading' | 'success' | 'error';
type CheckoutMode = 'subscription' | 'payment';

interface PaymentState {
  status: PaymentStatus;
  sessionId: string | null;
  checkoutMode: CheckoutMode | null;
  isConfirming: boolean;
  countdown: number | null;
}

export default function PaymentResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [paymentState, setPaymentState] = useState<PaymentState>({
    status: 'loading',
    sessionId: null,
    checkoutMode: null,
    isConfirming: false,
    countdown: null,
  });

  const { sessionId } = paymentState;
  const { data: stripeData, isLoading: stripeLoading, error: stripeError } = useStripe(sessionId);

  const updatePaymentState = useCallback((updates: Partial<PaymentState>) => {
    setPaymentState(prev => ({ ...prev, ...updates }));
  }, []);

  const urlParams = useMemo(
    () => ({
      success: searchParams.get('success'),
      canceled: searchParams.get('canceled'),
      sessionId: searchParams.get('session_id'),
    }),
    [searchParams]
  );

  useEffect(() => {
    const { success, canceled, sessionId: sessionIdParam } = urlParams;

    console.log('[payment-result] query params:', urlParams);

    if (success === 'true') {
      updatePaymentState({
        status: 'success',
        sessionId: sessionIdParam,
      });
      toast.success('Payment successful!');
    } else if (canceled === 'true') {
      updatePaymentState({ status: 'error' });
      toast.error('Payment was canceled.');
    } else {
      updatePaymentState({ status: 'error' });
      toast.error('Something went wrong with the payment.');
    }
  }, [urlParams, updatePaymentState]);

  // Handle stripe verification result
  useEffect(() => {
    if (!sessionId || !stripeData) return;

    if (stripeData.ok && stripeData.success && stripeData.paid) {
      console.log('[payment-result] verification successful:', stripeData);
      updatePaymentState({
        checkoutMode: stripeData.mode as CheckoutMode,
        isConfirming: false,
      });
    } else if (stripeData.ok && (!stripeData.success || !stripeData.paid)) {
      console.error('[payment-result] payment verification failed:', stripeData);
      toast.error('Payment was not completed successfully');
      updatePaymentState({
        status: 'error',
        isConfirming: false,
      });
    } else {
      console.error('[payment-result] verification error:', stripeData.error);
      toast.error(stripeData.error || 'Failed to finalize purchase');
      updatePaymentState({
        status: 'error',
        isConfirming: false,
      });
    }
  }, [sessionId, stripeData, updatePaymentState]);

  // Handle stripe verification error
  useEffect(() => {
    if (stripeError) {
      console.error('[payment-result] verification exception:', stripeError);
      toast.error('Failed to finalize purchase');
      updatePaymentState({
        status: 'error',
        isConfirming: false,
      });
    }
  }, [stripeError, updatePaymentState]);

  // Set confirming state when verification starts
  useEffect(() => {
    if (sessionId && stripeLoading && paymentState.status === 'success') {
      updatePaymentState({ isConfirming: true });
    }
  }, [sessionId, stripeLoading, paymentState.status, updatePaymentState]);

  // Auto-redirect countdown for successful payments
  useEffect(() => {
    const { status, isConfirming, checkoutMode } = paymentState;

    if (status === 'success' && !isConfirming && checkoutMode) {
      updatePaymentState({ countdown: 10 });

      const timer = setInterval(() => {
        setPaymentState(prev => {
          const newCountdown = prev.countdown ? prev.countdown - 1 : 0;

          if (newCountdown <= 0) {
            clearInterval(timer);
            router.push('/dashboard');
            return { ...prev, countdown: null };
          }

          return { ...prev, countdown: newCountdown };
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [
    paymentState.status,
    paymentState.isConfirming,
    paymentState.checkoutMode,
    router,
    updatePaymentState,
  ]);

  const handleContinue = useCallback(() => {
    router.push('/dashboard');
  }, [router]);

  const handleRetry = useCallback(() => {
    router.push('/billing');
  }, [router]);

  const { status, checkoutMode, isConfirming, countdown } = paymentState;

  if (status === 'loading' || (status === 'success' && checkoutMode === null && isConfirming)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Finalizing your purchase...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        {status === 'success' ? (
          <SuccessContent checkoutMode={checkoutMode} countdown={countdown} />
        ) : (
          <ErrorContent />
        )}

        <ActionButtons
          status={status}
          countdown={countdown}
          onContinue={handleContinue}
          onRetry={handleRetry}
        />
      </Card>
    </div>
  );
}

interface SuccessContentProps {
  checkoutMode: CheckoutMode | null;
  countdown: number | null;
}

function SuccessContent({ checkoutMode, countdown }: SuccessContentProps) {
  const getMessage = () => {
    switch (checkoutMode) {
      case 'subscription':
        return 'Thank you. Your subscription is now active and you have access to premium features.';
      case 'payment':
        return 'Thank you. Your credits have been added to your account.';
      default:
        return 'Thank you. Your payment was processed successfully.';
    }
  };

  return (
    <>
      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Payment Successful!</h1>
      <p className="text-muted-foreground mb-4">{getMessage()}</p>
      {countdown && (
        <p className="text-sm text-muted-foreground mb-6">
          Redirecting to dashboard in {countdown} seconds...
        </p>
      )}
    </>
  );
}

function ErrorContent() {
  return (
    <>
      <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-2">Payment Failed</h1>
      <p className="text-muted-foreground mb-6">
        Your payment was not completed. Please try again or contact support if you continue to have
        issues.
      </p>
    </>
  );
}

interface ActionButtonsProps {
  status: PaymentStatus;
  countdown: number | null;
  onContinue: () => void;
  onRetry: () => void;
}

function ActionButtons({ status, countdown, onContinue, onRetry }: ActionButtonsProps) {
  return (
    <div className="space-y-3">
      <Button onClick={onContinue} className="w-full">
        {countdown ? `Continue Now (${countdown}s)` : 'Continue to Dashboard'}
      </Button>
      {status === 'error' && (
        <Button variant="outline" onClick={onRetry} className="w-full">
          Try Again
        </Button>
      )}
    </div>
  );
}
