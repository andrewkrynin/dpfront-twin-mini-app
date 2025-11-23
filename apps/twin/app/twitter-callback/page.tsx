'use client';

import { authService } from '@dpfront/core/services';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { Spinner } from '@/components/common/Spinner';
import { useTwitter } from '@/hooks/useTwitter';
import { useUserStore } from '@/hooks/useUserStore';

function TwitterCallbackContent() {
	const searchParams = useSearchParams();
	const router = useRouter();
	const { processTwitterCallback } = useTwitter();
	const { initUser, user } = useUserStore();
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const handleTwitterCallback = async () => {
			try {
				// Check for error from Twitter OAuth
				const oauthError = searchParams.get('error');
				const errorDescription = searchParams.get('error_description');

				if (oauthError) {
					console.error('[TwitterCallback] OAuth error:', oauthError, errorDescription);
					setError(errorDescription || oauthError);
					return;
				}

				// For World Mini App: get session token and retrieve code/state from backend
				const sessionToken = searchParams.get('session');

				if (!sessionToken) {
					console.error('[TwitterCallback] No session token found');
					setError('Missing session token');
					return;
				}

				console.log('[TwitterCallback] Retrieving session from backend...');

				// Fetch code and state from backend
				const response = await fetch('/api/twitter/verify-session', {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({ token: sessionToken }),
				});

				if (!response.ok) {
					const errorData = await response.json();
					throw new Error(errorData.error || 'Failed to verify session');
				}

				const { code, state } = await response.json();

				console.log('[TwitterCallback] Retrieved code and state from session');

				// Process Twitter authentication
				// IMPORTANT: Pass the correct redirect_uri that was used to initiate the OAuth flow
				// For World Mini App, this is /api/twitter/callback
				const redirectUri = `${window.location.origin}/api/twitter/callback`;

				if (!user && code && state) {
					await authService.xAuth(code, state, redirectUri);
					await initUser();
					router.push('/');
					return;
				}

				if (code && state) {
					await processTwitterCallback({ code, state, redirectUri });
					router.push('/');
				}
			} catch (err) {
				console.error('[TwitterCallback] Error:', err);
				const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
				setError(errorMessage);
			}
		};

		handleTwitterCallback();
	}, []);

	// Show error state
	if (error) {
		return (
			<div className='p-4 space-y-4'>
				<div className='font-bold text-red-600'>Twitter Authentication Error</div>
				<div className='text-sm'>{error}</div>
				<button
					type='button'
					onClick={() => router.push('/')}
					className='px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300'
				>
					Return to Home
				</button>
			</div>
		);
	}

	// Show loading state
	return (
		<div className='p-4 space-y-2'>
			<Spinner text='Processing Twitter authentication...' />
			<div className='text-xs text-gray-500 mt-4'>
				<div>Session: {searchParams.get('session') ? 'Found' : 'Not found'}</div>
				{typeof window !== 'undefined' && (window as any).MiniKit && (
					<div className='mt-2 text-green-600'>✓ World MiniKit detected</div>
				)}
			</div>
		</div>
	);
}

export default function TwitterCallbackPage() {
	return (
		<Suspense fallback={<Spinner text='Loading...' />}>
			<TwitterCallbackContent />
		</Suspense>
	);
}
