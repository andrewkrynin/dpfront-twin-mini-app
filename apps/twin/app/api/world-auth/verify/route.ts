import { verifySiweMessage } from '@worldcoin/minikit-js';
import { cookies } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';

interface VerifyRequestBody {
	payload: {
		status: 'success' | 'error';
		message: string;
		signature: string;
		address: string;
		version: number;
	};
	nonce: string;
}

export async function POST(req: NextRequest) {
	try {
		const body = (await req.json()) as VerifyRequestBody;
		const { payload, nonce } = body;

		// Validate request body
		if (!payload || !nonce) {
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: 'Missing required fields',
				},
				{ status: 400 },
			);
		}

		// Check if payload indicates an error
		if (payload.status === 'error') {
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: payload.message || 'Authentication failed',
				},
				{ status: 400 },
			);
		}

		// Retrieve stored nonce from cookie
		const cookieStore = await cookies();
		const storedNonce = cookieStore.get('world-siwe-nonce')?.value;

		if (!storedNonce) {
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: 'No nonce found. Please restart authentication.',
				},
				{ status: 400 },
			);
		}

		// Verify nonce matches
		if (nonce !== storedNonce) {
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: 'Invalid nonce',
				},
				{ status: 400 },
			);
		}

		// Verify the SIWE message
		// Only verify if status is success
		if (payload.status !== 'success') {
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: 'Invalid payload status',
				},
				{ status: 400 },
			);
		}

		// TypeScript type narrowing: at this point payload.status is 'success'
		const successPayload = {
			status: 'success' as const,
			message: payload.message,
			signature: payload.signature,
			address: payload.address,
			version: payload.version,
		};

		const validMessage = await verifySiweMessage(successPayload, nonce);

		// Clear the nonce cookie after verification
		cookieStore.delete('world-siwe-nonce');

		if (validMessage.isValid) {
			// Just verify SIWE signature locally, don't create user yet
			// User will be created when they complete World ID verification
			cookieStore.set('world-auth-address', payload.address, {
				httpOnly: true,
				secure: process.env.NODE_ENV === 'production',
				sameSite: 'strict',
				maxAge: 60 * 60 * 15, // 15 minutes (temporary, until World ID verification)
				path: '/',
			});

			return NextResponse.json({
				status: 'success',
				isValid: true,
				address: payload.address,
			});
		}

		return NextResponse.json(
			{
				status: 'error',
				isValid: false,
				message: 'Invalid signature',
			},
			{ status: 400 },
		);
	} catch (error) {
		console.error('Error verifying SIWE message:', error);
		const errorMessage = error instanceof Error ? error.message : 'Unknown error';

		return NextResponse.json(
			{
				status: 'error',
				isValid: false,
				message: `Verification failed: ${errorMessage}`,
			},
			{ status: 500 },
		);
	}
}
