'use client';

import { authService } from '@dpfront/core/services';
import { MiniKit } from '@worldcoin/minikit-js';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useUserStore } from './useUserStore';

interface TwitterAuthMessage {
	type: 'twitter-auth-success' | 'twitter-auth-error';
	code?: string;
	state?: string;
	error?: string;
}

interface UseTwitterAuthReturn {
	connectTwitter: () => void;
	isLoading: boolean;
	error: string | null;
	isConnected: boolean;
}

/**
 * Hook for Twitter authentication optimized for World Mini App
 * Automatically detects Mini App environment and uses popup instead of redirect
 */
export function useTwitterAuth(): UseTwitterAuthReturn {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const { user, initUser } = useUserStore();

	const isInMiniApp = typeof window !== 'undefined' && MiniKit.isInstalled();

	/**
	 * Handle messages from OAuth popup window and URL parameters (for deep link returns)
	 */
	useEffect(() => {
		if (!isInMiniApp) return;

		// Handle URL parameters for deep link returns from external browser
		const handleUrlParams = async () => {
			const urlParams = new URLSearchParams(window.location.search);
			const twitterSuccess = urlParams.get('twitter_success');
			const twitterError = urlParams.get('twitter_error');

			if (twitterSuccess === 'true') {
				setIsLoading(true);
				try {
					await initUser();
					toast.success('Twitter connected successfully');
					setError(null);
					// Clean up URL
					window.history.replaceState({}, '', window.location.pathname);
				} catch (err) {
					const errorMessage = err instanceof Error ? err.message : 'Failed to update user data';
					setError(errorMessage);
					toast.error(errorMessage);
				} finally {
					setIsLoading(false);
				}
			} else if (twitterError) {
				setIsLoading(false);
				setError(twitterError);
				toast.error(twitterError);
				// Clean up URL
				window.history.replaceState({}, '', window.location.pathname);
			}
		};

		handleUrlParams();

		// Handle popup messages (fallback)
		const handleMessage = async (event: MessageEvent<TwitterAuthMessage>) => {
			// Verify message origin for security
			if (event.origin !== window.location.origin) return;

			const { type, code, state, error: authError } = event.data;

			if (type === 'twitter-auth-success' && code && state) {
				setIsLoading(true);
				try {
					// The callback page already processed the auth, just update UI
					await initUser();
					toast.success('Twitter connected successfully');
					setError(null);
				} catch (err) {
					const errorMessage = err instanceof Error ? err.message : 'Failed to update user data';
					setError(errorMessage);
					toast.error(errorMessage);
				} finally {
					setIsLoading(false);
				}
			} else if (type === 'twitter-auth-error') {
				setIsLoading(false);
				const errorMessage = authError || 'Twitter authentication failed';
				setError(errorMessage);
				toast.error(errorMessage);
			}
		};

		window.addEventListener('message', handleMessage);
		return () => window.removeEventListener('message', handleMessage);
	}, [isInMiniApp, initUser]);

	/**
	 * Initiate Twitter OAuth flow
	 * For World Mini App: uses backend callback endpoint that redirects back via deep link
	 * For regular web: uses normal callback URL
	 */
	const connectTwitter = useCallback(() => {
		setIsLoading(true);
		setError(null);

		try {
			// For World Mini App, we MUST use a backend endpoint as callback
			// because World App doesn't pass URL params to mini apps correctly
			// The backend will create a session and redirect back via worldapp:// deep link
			const callbackUrl = `${window.location.origin}/api/twitter/callback`;

			console.log('[Twitter Auth] Starting OAuth flow with callback:', callbackUrl);
			toast.info('Opening Twitter authentication...');

			// xInit handles both Mini App and web browser cases
			authService.xInit(callbackUrl);
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : 'Failed to start Twitter authentication';
			setError(errorMessage);
			setIsLoading(false);
			toast.error(errorMessage);
		}
	}, []);

	return {
		connectTwitter,
		isLoading,
		error,
		isConnected: !!user?.twitterUserId,
	};
}
