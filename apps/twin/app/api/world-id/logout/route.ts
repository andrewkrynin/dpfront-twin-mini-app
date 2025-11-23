import { type NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
	try {
		// Create response
		const response = NextResponse.json({
			status: 'success',
			message: 'Successfully logged out',
		});

		// Clear World ID session cookies
		response.cookies.delete('world-id-session');
		response.cookies.delete('world-id-token');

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
