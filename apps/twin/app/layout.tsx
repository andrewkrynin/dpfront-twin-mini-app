import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';

import { Providers } from '@/providers/providers';

import './global.css';
import './mantine-overrides.css';

const spaceGrotesk = Space_Grotesk({
	subsets: ['latin'],
	variable: '--font-space-grotesk',
	display: 'swap',
});

export const metadata: Metadata = {
	title: 'Doppelganger AI',
	description: 'Doppelganger is a platform for creating and sharing AI agents.',
	manifest: '/manifest.webmanifest',
	icons: {
		icon: [
			{ url: '/favicon.ico', sizes: 'any' },
			{ url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
			{ url: '/icon-512x512.png', type: 'image/png', sizes: '512x512' },
		],
		shortcut: '/favicon.ico',
		apple: '/favicon-32x32.png',
	},
	appleWebApp: {
		capable: true,
		statusBarStyle: 'default',
		title: 'Twin AI',
	},
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang='en'
			suppressHydrationWarning
		>
			<head>
				<meta
					name='viewport'
					content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover'
				/>
				<meta
					name='apple-mobile-web-app-capable'
					content='yes'
				/>
				<meta
					name='apple-mobile-web-app-status-bar-style'
					content='default'
				/>
				<meta
					name='apple-mobile-web-app-title'
					content='Twin AI'
				/>
				<meta
					name='mobile-web-app-capable'
					content='yes'
				/>
				<meta
					name='theme-color'
					content='#000000'
				/>
			</head>
			<body className={`${spaceGrotesk.variable} antialiased`}>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
