import { type NextRequest, NextResponse } from 'next/server';
import type { WorldIdVerifyRequest } from '@/types/world-id.types';

interface BackendVerifyResponse {
	isValid: boolean;
	user?: Record<string, unknown>;
	sessionId?: string;
	accessToken?: string;
	wallet?: Record<string, unknown>;
	message?: string;
}

export async function POST(req: NextRequest) {
	try {
		const body = (await req.json()) as WorldIdVerifyRequest;
		const { payload, action, signal } = body;

		// Validate request body
		if (!payload || !action) {
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: 'Missing required fields: payload and action are required',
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
					message: 'World ID verification was cancelled or failed',
				},
				{ status: 400 },
			);
		}

		// Validate payload structure for success case
		if (
			!payload.proof ||
			!payload.merkle_root ||
			!payload.nullifier_hash ||
			!payload.verification_level
		) {
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: 'Invalid payload structure',
				},
				{ status: 400 },
			);
		}

		// Get backend API URL from environment
		const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL_SERVER;
		if (!backendUrl) {
			console.error('Backend API URL is not configured');
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: 'Server configuration error',
				},
				{ status: 500 },
			);
		}

		// Forward the verification request to backend
		const verifyUrl = `${backendUrl}/api/v2/auth/world/verify-world-id`;
		const requestBody = {
			payload: {
				proof: payload.proof,
				merkle_root: payload.merkle_root,
				nullifier_hash: payload.nullifier_hash,
				verification_level: payload.verification_level,
			},
			action,
			signal: signal || '',
		};

		console.log('Forwarding World ID verification:', {
			url: verifyUrl,
			action,
			signal,
			hasProof: !!payload.proof,
			verification_level: payload.verification_level,
			nullifier_hash: payload.nullifier_hash,
		});

		const response = await fetch(verifyUrl, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(requestBody),
		});

		if (!response.ok) {
			const errorText = await response.text();
			console.error('Backend verification failed:', {
				status: response.status,
				statusText: response.statusText,
				url: verifyUrl,
				errorText,
			});
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: `Backend verification failed: ${response.status} ${response.statusText}`,
					details: errorText,
				},
				{ status: response.status },
			);
		}

		const verifyResult = (await response.json()) as BackendVerifyResponse;

		if (!verifyResult.isValid) {
			return NextResponse.json(
				{
					status: 'error',
					isValid: false,
					message: verifyResult.message || 'Verification failed',
				},
				{ status: 400 },
			);
		}

		// Set authenticated session cookie with access token
		if (verifyResult.accessToken) {
			// Note: Setting cookies in Next.js App Router is done via response headers
			const response = NextResponse.json({
				status: 'success',
				isValid: true,
				user: verifyResult.user,
				sessionId: verifyResult.sessionId,
				accessToken: verifyResult.accessToken,
				wallet: verifyResult.wallet,
			});

			response.cookies.set('world-id-session', verifyResult.sessionId || '', {
				httpOnly: true,
				secure: process.env.NODE_ENV === 'production',
				sameSite: 'strict',
				maxAge: 60 * 60 * 24 * 7, // 7 days
				path: '/',
			});

			response.cookies.set('world-id-token', verifyResult.accessToken, {
				httpOnly: true,
				secure: process.env.NODE_ENV === 'production',
				sameSite: 'strict',
				maxAge: 60 * 60 * 24 * 7, // 7 days
				path: '/',
			});

			return response;
		}

		return NextResponse.json({
			status: 'success',
			isValid: true,
			user: verifyResult.user,
			sessionId: verifyResult.sessionId,
			wallet: verifyResult.wallet,
		});
	} catch (error) {
		console.error('Error verifying World ID:', error);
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