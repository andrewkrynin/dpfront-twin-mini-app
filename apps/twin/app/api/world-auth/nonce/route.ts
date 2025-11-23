import crypto from 'crypto';
import { cookies } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
	try {
		// Generate a cryptographically secure nonce
		const nonce = crypto.randomUUID().replace(/-/g, '');

		// Store nonce in a secure HTTP-only cookie
		const cookieStore = await cookies();
		cookieStore.set('world-siwe-nonce', nonce, {
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'strict',
			maxAge: 60 * 15, // 15 minutes
			path: '/',
		});

		return NextResponse.json(
			{ nonce },
			{
				status: 200,
				headers: {
					'Cache-Control': 'no-store, must-revalidate',
				},
			},
		);
	} catch (error) {
		console.error('Error generating nonce:', error);
		return NextResponse.json({ error: 'Failed to generate nonce' }, { status: 500 });
	}
}
