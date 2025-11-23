import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Plus_Jakarta_Sans, Roboto, Space_Grotesk } from 'next/font/google';
import { headers } from 'next/headers';

import { Providers } from '@/components/providers';

import './global.css';
import { ReactScan } from '@/utils';

const fontSans = Geist({
	subsets: ['latin'],
	variable: '--font-sans',
});

const fontMono = Geist_Mono({
	subsets: ['latin'],
	variable: '--font-mono',
});

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

const plusJakartaSans = Plus_Jakarta_Sans({
	variable: '--font-plus-jakarta-sans',
	subsets: ['latin'],
});

const roboto = Roboto({
	variable: '--font-roboto',
	weight: ['400', '500', '700'],
	subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
	variable: '--font-space-grotesk',
	weight: ['300', '400', '500', '600', '700'],
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'Twitter Agent',
	description: 'Twitter Agent by doppelgangers.ai',
	icons: {
		icon: [
			{ url: '/favicon.ico', sizes: 'any' },
			{ url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
		],
		shortcut: '/favicon.ico',
		apple: '/favicon-32x32.png',
	},
};

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const headersObj = await headers();
	const cookies = headersObj.get('cookie');

	return (
		<html
			lang='en'
			suppressHydrationWarning
		>
			{/* <ReactScan /> */}
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${plusJakartaSans.variable} ${roboto.variable} ${fontSans.variable} ${fontMono.variable} ${spaceGrotesk.variable} font-sans antialiased bg-[#25242B]`}
			>
				<Providers cookies={cookies}>{children}</Providers>
			</body>
		</html>
	);
}
