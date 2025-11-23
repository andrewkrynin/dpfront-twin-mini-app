import { type NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
	try {
		// Create response
		const response = NextResponse.json({
			status: 'success',
			message: 'Successfully logged out',
		});

		// Clear World Auth session cookies
		response.cookies.delete('world-auth-address');
		response.cookies.delete('world-auth-token');
		response.cookies.delete('world-siwe-nonce');

		return response;
	} catch (error) {
		console.error('Error during logout:', error);
		const errorMessage = error instanceof Error ? error.message : 'Unknown error';

		return NextResponse.json(
			{
				status: 'error',
				message: `Logout failed: ${errorMessage}`,
			},
			{ status: 500 },
		);
	}
}