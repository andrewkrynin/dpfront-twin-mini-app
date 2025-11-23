import { authService } from '@dpfront/core/services';
import { queryClient } from '@dpfront/core/web3';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

interface UseTwitterConnectionOptions {
	callbackUrl?: string;
	onSuccess?: () => void;
	onError?: (error: Error) => void;
}

/**
 * Legacy hook for Twitter OAuth connection using TanStack Query mutation.
 *
 * ⚠️ DEPRECATED for Mini Apps (World App, Telegram)
 * This hook initiates an OAuth redirect flow, which means:
 * - The page navigates away completely
 * - onSuccess/onError callbacks never fire (page is gone)
 * - Not suitable for Mini Apps that need deep link returns
 *
 * For Mini Apps, use `useTwitterAuth` from `@/hooks/useTwitterAuth` instead,
 * which properly handles:
 * - Deep link returns from external browsers
 * - URL parameter processing after auth
 * - Mini App environment detection
 *
 * This hook is still valid for:
 * - Regular web applications (non-Mini App)
 * - Server-side flows where redirect is expected
 *
 * @param options - Configuration options
 * @param options.callbackUrl - Custom callback URL (default: '/twitter-callback')
 * @param options.onSuccess - Success callback (⚠️ won't fire in redirect flow!)
 * @param options.onError - Error callback
 */
export const useTwitterConnection = (options?: UseTwitterConnectionOptions) => {
	const { callbackUrl = '/twitter-callback',  onSuccess, onError } = options || {};

	const connectMutation = useMutation({
		mutationFn: () => {
			const fullCallbackUrl =
				typeof window !== 'undefined' ? window.location.origin + callbackUrl : callbackUrl;
			return authService.xInit(fullCallbackUrl);
		},
		onSuccess: () => {
			// ⚠️ This will never be called in redirect flow!
			// The page navigates away before this callback can execute
			queryClient.invalidateQueries({ queryKey: ['user'] });
			onSuccess?.();
		},
		onError: (error: Error) => {
			toast.error('Failed to connect Twitter account. Please try again.');
			onError?.(error);
		},
	});

	return {
		connectTwitter: connectMutation.mutate,
		isConnecting: connectMutation.isPending,
		isSuccess: connectMutation.isSuccess,
		error: connectMutation.error,
	};
};
