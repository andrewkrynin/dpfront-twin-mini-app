import { type NextRequest, NextResponse } from 'next/server';

interface SessionData {
	code: string;
	state: string;
	expiresAt: number;
}

/**
 * Verify and decode Twitter OAuth session token
 * This endpoint decodes the base64 token and validates expiration
 */
export async function POST(request: NextRequest) {
	try {
		const { token } = await request.json();

		if (!token) {
			return NextResponse.json({ error: 'Missing token' }, { status: 400 });
		}

		// Decode base64 token
		const decodedString = Buffer.from(token, 'base64url').toString('utf-8');
		const sessionData: SessionData = JSON.parse(decodedString);

		// Validate session data structure
		if (!sessionData.code || !sessionData.state || !sessionData.expiresAt) {
			return NextResponse.json({ error: 'Invalid session data' }, { status: 401 });
		}

		// Check if session is expired
		if (Date.now() > sessionData.expiresAt) {
			return NextResponse.json({ error: 'Session expired' }, { status: 401 });
		}

		console.log('[Twitter Verify Session] Session verified successfully');

		return NextResponse.json({
			code: sessionData.code,
			state: sessionData.state,
		});
	} catch (error) {
		console.error('[Twitter Verify Session] Error:', error);

		return NextResponse.json(
			{ error: 'Invalid token', message: error instanceof Error ? error.message : 'Unknown error' },
			{ status: 401 }
		);
	}
}
