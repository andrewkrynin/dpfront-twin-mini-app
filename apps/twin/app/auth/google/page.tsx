'use client';

import { authService } from '@dpfront/core/services';
import { useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

import { Spinner } from '@/components/common/Spinner';
import { useUserStore } from '@/hooks';

function GoogleAuthCallback() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const { initUser } = useUserStore();
	const code = searchParams.get('code');

	const { data, isSuccess } = useQuery({
		queryKey: ['google-auth', code],
		queryFn: () => authService.googleAuth(code as string),
		enabled: !!code,
		retry: false,
		staleTime: Infinity,
	});

	useEffect(() => {
		if (isSuccess && data?.accessToken) {
			initUser().then(() => router.push('/dashboard/explore'));
		}
	}, [isSuccess, data, initUser, router]);

	return <Spinner />;
}

export default function GoogleAuthPage() {
	return (
		<Suspense fallback={<Spinner />}>
			<GoogleAuthCallback />
		</Suspense>
	);
}
