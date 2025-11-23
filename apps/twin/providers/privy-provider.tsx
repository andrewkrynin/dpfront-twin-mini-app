'use client';

import { useTheme } from '@dpfront/ui-system/theme';
import { PrivyProvider } from '@privy-io/react-auth';
import { useEffect, useState } from 'react';

interface PrivyProviderProps {
	children: React.ReactNode;
}

export default function Providers({ children }: PrivyProviderProps) {
	const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
	const { theme, systemTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!privyAppId) {
		console.error('NEXT_PUBLIC_PRIVY_APP_ID is not configured');
		return <>{children}</>;
	}

	if (!mounted) {
		return <>{children}</>;
	}

	const currentTheme = theme === 'system' ? systemTheme : theme;

	return (
		<PrivyProvider
			appId={privyAppId}
			config={{
				loginMethods: ['email', 'google', 'wallet'],
				appearance: {
					theme: currentTheme === 'dark' ? 'dark' : 'light',
					accentColor: '#676FFF',
				},
			}}
		>
			{children}
		</PrivyProvider>
	);
}
