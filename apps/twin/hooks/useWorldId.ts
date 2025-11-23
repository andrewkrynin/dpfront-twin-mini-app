'use client';

import { apiClient } from '@dpfront/core/api';
import { type ISuccessResult, MiniKit, VerificationLevel } from '@worldcoin/minikit-js';
import Cookie from 'js-cookie';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import { useUserStore } from './useUserStore';

interface WorldIdUser {
	nullifierHash: string;
	verificationLevel: VerificationLevel;
}

interface UseWorldIdReturn {
	signIn: () => Promise<void>;
	verify: () => Promise<void>;
	signOut: () => Promise<void>;
	isLoading: boolean;
	isVerified: boolean;
	user: WorldIdUser | null;
	error: string | null;
}

/**
 * Hook for World ID verification (proof of personhood)
 * Uses nullifier_hash as unique user identifier instead of wallet address
 */
export function useWorldId(): UseWorldIdReturn {
	const [isLoading, setIsLoading] = useState(false);
	const [user, setUser] = useState<WorldIdUser | null>(null);
	const [error, setError] = useState<string | null>(null);
	const userStore = useUserStore();

	/**
	 * Sign in user with World ID (Wallet Auth + World ID Verification)
	 */
	const signIn = useCallback(async () => {
		// Check if MiniKit is installed (app is running inside World App)
		if (!MiniKit.isInstalled()) {
			const errorMsg = 'This feature is only available in World App';
			setError(errorMsg);
			toast.error(errorMsg);
			return;
		}

		setIsLoading(true);
		setError(null);

		try {
			// Step 1: Get nonce from backend
			const nonceResponse = await fetch('/api/world-auth/nonce', {
				method: 'GET',
			});

			if (!nonceResponse.ok) {
				throw new Error('Failed to get nonce');
			}

			const { nonce } = await nonceResponse.json();

			// Step 2: Trigger World ID Wallet Auth (SIWE)
			const { finalPayload: walletPayload } = await MiniKit.commandsAsync.walletAuth({
				nonce,
				statement: 'Sign in to Doppelganger AI',
				expirationTime: new Date(Date.now() + 15 * 60 * 1000), // 15 minutes
			});

			// Step 3: Check if user canceled or error occurred
			if (walletPayload.status === 'error') {
				throw new Error('Wallet authentication was cancelled or failed');
			}

			// Step 4: Verify SIWE signature locally
			const walletResponse = await fetch('/api/world-auth/verify', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					payload: walletPayload,
					nonce,
				}),
			});

			const walletResult = await walletResponse.json();

			if (!walletResponse.ok || !walletResult.isValid) {
				throw new Error(walletResult.message || 'Wallet verification failed');
			}

			const walletAddress = walletPayload.address;

			// Step 5: Now trigger World ID verification (proof of personhood)
			const { finalPayload: worldIdPayload } = await MiniKit.commandsAsync.verify({
				action: 'login',
				signal: walletAddress, // Pass wallet address as signal
				verification_level: VerificationLevel.Device, // Device for testing, Orb for production
			});

			if (worldIdPayload.status === 'error') {
				throw new Error('World ID verification was cancelled or failed');
			}

			// Step 6: Send World ID proof to backend (creates user!)
			const worldIdResponse = await fetch('/api/world-id/verify', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					payload: worldIdPayload,
					action: 'login',
					signal: walletAddress,
				}),
			});

			const worldIdResult = await worldIdResponse.json();

			if (!worldIdResponse.ok || !worldIdResult.isValid) {
				throw new Error(worldIdResult.message || 'World ID verification failed');
			}

			// Step 7: Set access token if provided
			if (worldIdResult.accessToken) {
				Cookie.set('accessToken', worldIdResult.accessToken, {
					expires: 7, // 7 days
					sameSite: 'strict',
					secure: process.env.NODE_ENV === 'production',
				});
				apiClient.setAuthToken(worldIdResult.accessToken);
			}

			// Step 8: Set authenticated state
			const nullifierHash = (worldIdPayload as ISuccessResult).nullifier_hash;
			const verificationLevel = (worldIdPayload as ISuccessResult).verification_level;

			setUser({
				nullifierHash,
				verificationLevel,
			});

			// Step 9: Update user store with backend user data
			if (worldIdResult.user) {
				userStore.setUser(worldIdResult.user);
			}

			toast.success('Successfully signed in with World ID');
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : 'Authentication failed';
			setError(errorMessage);
			toast.error(errorMessage);
			console.error('World ID authentication error:', err);
		} finally {
			setIsLoading(false);
		}
	}, [userStore]);

	/**
	 * Sign out from World ID
	 */
	const signOut = useCallback(async () => {
		setIsLoading(true);

		try {
			// Call logout endpoint to clear server-side cookies
			const response = await fetch('/api/world-auth/logout', {
				method: 'POST',
			});

			if (!response.ok) {
				throw new Error('Logout failed');
			}

			// Clear access token
			Cookie.remove('accessToken');
			apiClient.clearAuthToken();

			// Clear local state
			setUser(null);
			setError(null);

			// Clear user store
			await userStore.logout();

			toast.success('Successfully signed out');
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : 'Sign out failed';
			setError(errorMessage);
			toast.error(errorMessage);
			console.error('Sign out error:', err);
		} finally {
			setIsLoading(false);
		}
	}, [userStore]);

	/**
	 * Verify user with World ID proof of personhood (optional, after sign in)
	 */
	const verify = useCallback(async () => {
		// Check if MiniKit is installed (app is running inside World App)
		if (!MiniKit.isInstalled()) {
			const errorMsg = 'This feature is only available in World App';
			setError(errorMsg);
			toast.error(errorMsg);
			return;
		}

		setIsLoading(true);
		setError(null);

		try {
			// Step 1: Trigger World ID verification (proof of personhood)
			const { finalPayload } = await MiniKit.commandsAsync.verify({
				action: 'login',
				signal: user?.nullifierHash || '', // Pass wallet address as signal
				verification_level: VerificationLevel.Device, // Use Device for testing, Orb for production
			});

			// Step 2: Check if user canceled or error occurred
			if (finalPayload.status === 'error') {
				throw new Error('World ID verification was cancelled or failed');
			}

			// Step 3: Send proof to our Next.js API route for verification
			const response = await fetch('/api/world-id/verify', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					payload: finalPayload,
					action: 'login',
					signal: user?.nullifierHash || '',
				}),
			});

			const verifyResult = await response.json();

			if (!response.ok || !verifyResult.isValid) {
				throw new Error(verifyResult.message || 'Verification failed on backend');
			}

			// Step 4: Set access token if provided
			if (verifyResult.accessToken) {
				Cookie.set('accessToken', verifyResult.accessToken, {
					expires: 7, // 7 days
					sameSite: 'strict',
					secure: process.env.NODE_ENV === 'production',
				});
				apiClient.setAuthToken(verifyResult.accessToken);
			}

			// Step 5: Update verified state
			const nullifierHash = (finalPayload as ISuccessResult).nullifier_hash;
			const verificationLevel = (finalPayload as ISuccessResult).verification_level;

			setUser({
				nullifierHash,
				verificationLevel,
			});

			// Step 6: Update user store with backend user data
			if (verifyResult.user) {
				userStore.setUser(verifyResult.user);
			}

			toast.success('Successfully verified with World ID');
		} catch (err) {
			const errorMessage = err instanceof Error ? err.message : 'Verification failed';
			setError(errorMessage);
			toast.error(errorMessage);
			console.error('World ID verification error:', err);
		} finally {
			setIsLoading(false);
		}
	}, [user, userStore]);

	return {
		signIn,
		verify,
		signOut,
		isLoading,
		isVerified: !!user,
		user,
		error,
	};
}
