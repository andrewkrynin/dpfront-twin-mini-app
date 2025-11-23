import { type NextRequest, NextResponse } from 'next/server';

/**
 * Twitter OAuth callback endpoint
 * This endpoint receives the OAuth callback from Twitter and redirects back to World Mini App
 * with a session ID that the frontend can use to retrieve the code and state
 */
export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const code = searchParams.get('code');
		const state = searchParams.get('state');
		const error = searchParams.get('error');
		const errorDescription = searchParams.get('error_description');

		console.log('[Twitter Callback API] Received callback:', {
			hasCode: !!code,
			hasState: !!state,
			error,
			errorDescription,
		});

		// Handle OAuth error from Twitter
		if (error) {
			const worldAppDeeplink = `worldapp://mini-app?app_id=${process.env.NEXT_PUBLIC_WORLD_APP_ID}&path=${encodeURIComponent(
				`/twitter-callback?error=${encodeURIComponent(error)}&error_description=${encodeURIComponent(errorDescription || 'Unknown error')}`
			)}`;
			return Response.redirect(worldAppDeeplink);
		}

		if (!code || !state) {
			console.error('[Twitter Callback API] Missing code or state');
			const worldAppDeeplink = `worldapp://mini-app?app_id=${process.env.NEXT_PUBLIC_WORLD_APP_ID}&path=${encodeURIComponent(
				'/twitter-callback?error=missing_params'
			)}`;
			return Response.redirect(worldAppDeeplink);
		}

		// Create session token using Base64 encoding
		// Contains code, state, and expiration timestamp
		const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes from now
		const sessionData = {
			code,
			state,
			expiresAt,
		};

		// Simple base64 encoding for session data
		// In production, consider using encryption or signed JWT
		const token = Buffer.from(JSON.stringify(sessionData)).toString('base64url');

		console.log('[Twitter Callback API] Created session token, redirecting to World App');

		// Redirect back to World Mini App with session token in path
		const worldAppDeeplink = `worldapp://mini-app?app_id=${process.env.NEXT_PUBLIC_WORLD_APP_ID}&path=${encodeURIComponent(
			`/twitter-callback?session=${token}`
		)}`;

		return Response.redirect(worldAppDeeplink);
	} catch (error) {
		console.error('[Twitter Callback API] Error:', error);
		return NextResponse.json(
			{ error: 'Internal server error', message: error instanceof Error ? error.message : 'Unknown error' },
			{ status: 500 }
		);
	}
}
