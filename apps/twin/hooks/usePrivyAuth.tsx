'use client';

import { useAuth } from '@dpfront/core/v2';
import { usePrivy } from '@privy-io/react-auth';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useUserStore } from './useUserStore';

interface UsePrivyAuthOptions {
	redirectAfterLogin?: boolean;
}

export const usePrivyAuth = ({ redirectAfterLogin = true }: UsePrivyAuthOptions = {}) => {
	const {
		login: privyLogin,
		logout: privyLogout,
		ready,
		authenticated: privyAuthenticated,
		getAccessToken,
	} = usePrivy();

	const {
		revokeSession,
		isAuthenticated: isApiAuthenticated,
		authData,
		isLoading: apiLoading,
		verifyToken,
	} = useAuth();

	const router = useRouter();
	const userStore = useUserStore();

	const verifyingRef = useRef(false);
	const lastTokenRef = useRef<string | null>(null);

	useEffect(() => {
		if (!ready || !privyAuthenticated) return;
		if (isApiAuthenticated) return;
		if (verifyingRef.current) return;

		verifyingRef.current = true;
		(async () => {
			try {
				const token = await getAccessToken();
				if (!token) return;
				if (lastTokenRef.current === token) return;
				const result = await verifyToken(token);

				if (result.user) {
					userStore.initUser().then(() => {
						toast.success('Authenticated successfully');
					});
				}

				lastTokenRef.current = token;
			} catch (e) {
				console.error('Token verification failed:', e);
				toast.error('Authentication failed');
			} finally {
				verifyingRef.current = false;
			}
		})();
	}, [ready, privyAuthenticated, isApiAuthenticated, getAccessToken, verifyToken]);

	const login = () => {
		if (!ready) {
			toast.error('Authentication system is not ready');
			return;
		}

		privyLogin();
	};

	const logout = async () => {
		let revokeError: Error | null = null;
		let privyError: Error | null = null;

		try {
			if (authData?.sessionId) {
				await revokeSession(authData.sessionId);
			}
		} catch (error) {
			console.error('Session revocation failed:', error);
			revokeError = error instanceof Error ? error : new Error('Unknown error');
		}

		try {
			await privyLogout();
		} catch (error) {
			console.error('Privy logout failed:', error);
			privyError = error instanceof Error ? error : new Error('Unknown error');
		}

		if (revokeError || privyError) {
			toast.error('Failed to disconnect completely');
			throw new Error(`Logout errors: ${revokeError?.message || 'none'}, ${privyError?.message || 'none'}`);
		}

		toast.success('Disconnected successfully');
	};

	return {
		isAuthenticated: isApiAuthenticated && privyAuthenticated,
		isPrivyAuthenticated: privyAuthenticated,
		isLoading: apiLoading,
		authData,
		ready,

		login,
		logout,
	};
};
