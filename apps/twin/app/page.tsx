'use client';

import { redirect, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function RootPage() {
	const searchParams = useSearchParams();
	const usernameFromParams = searchParams.get('username');

	if (usernameFromParams) {
		redirect('/landing?username=' + usernameFromParams);
	}

	redirect('/landing');

	// This line will never be reached due to redirect, but TypeScript needs it
	return null;
}

export default function Page() {
	return (
		<Suspense>
			<RootPage />
		</Suspense>
	);
}
