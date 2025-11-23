'use client';

import { createTheme, type MantineColorsTuple, MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { useTheme } from '@dpfront/ui-system';
import { useEffect, useState } from 'react';

const colors = {
	primary: [
		'#f3f0ff',
		'#e5dbff',
		'#d0bfff',
		'#b197fc',
		'#6366f1',
		'#845ef7',
		'#7950f2',
		'#7048e8',
		'#6741d9',
		'#5f3dc4',
	] as MantineColorsTuple,

	secondary: [
		'#f8f9fc',
		'#f1f3f9',
		'#e7e9f0',
		'#d0d3e0',
		'#b5bad0',
		'#9ba1b9',
		'#8088a2',
		'#66708c',
		'#4d5875',
		'#34405e',
	] as MantineColorsTuple,
};

const theme = createTheme({
	colors,
	primaryColor: 'primary',
	primaryShade: 4,

	fontFamily: 'Space Grotesk, ui-sans-serif, sans-serif, system-ui',
	fontFamilyMonospace: 'JetBrains Mono, monospace',
	headings: {
		fontFamily: 'SF Pro Display, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
		fontWeight: '600',
	},

	radius: {
		xs: 'calc(0.5rem - 4px)',
		sm: 'calc(0.5rem - 2px)',
		md: '0.5rem',
		lg: 'calc(0.5rem + 4px)',
		xl: 'calc(0.5rem + 8px)',
	},
	defaultRadius: 'md',

	shadows: {
		xs: '0px 4px 8px -1px hsl(0 0% 0% / 0.05)',
		sm: '0px 4px 8px -1px hsl(0 0% 0% / 0.1), 0px 1px 2px -2px hsl(0 0% 0% / 0.1)',
		md: '0px 4px 8px -1px hsl(0 0% 0% / 0.1), 0px 2px 4px -2px hsl(0 0% 0% / 0.1)',
		lg: '0px 4px 8px -1px hsl(0 0% 0% / 0.1), 0px 4px 6px -2px hsl(0 0% 0% / 0.1)',
		xl: '0px 4px 8px -1px hsl(0 0% 0% / 0.1), 0px 8px 10px -2px hsl(0 0% 0% / 0.1)',
	},

	spacing: {
		xs: '0.5rem',
		sm: '0.75rem',
		md: '1rem',
		lg: '1.5rem',
		xl: '2rem',
	},

	other: {
		oklchColors: {
			background: 'oklch(0.9842 0.0034 247.8575)',
			foreground: 'oklch(0.2795 0.0368 260.031)',
			primary: 'oklch(0.5854 0.2041 277.1173)',
			primaryForeground: 'oklch(1 0 0)',
			destructive: 'oklch(0.6368 0.2078 25.3313)',
			muted: 'oklch(0.967 0.0029 264.5419)',
			mutedForeground: 'oklch(0.551 0.0234 264.3637)',
			accent: 'oklch(0.9299 0.0334 272.7879)',
			border: 'oklch(0.8717 0.0093 258.3382)',
		},
	},

	autoContrast: true,
	luminanceThreshold: 0.3,
});

export function MantineThemeProvider({ children }: { children: React.ReactNode }) {
	const { theme: nextTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) {
		return <MantineProvider theme={theme}>{children}</MantineProvider>;
	}

	const mantineColorScheme = nextTheme === 'dark' ? 'dark' : 'light';

	return (
		<MantineProvider
			theme={theme}
			forceColorScheme={mantineColorScheme}
		>
			{children}
		</MantineProvider>
	);
}

export { theme };
