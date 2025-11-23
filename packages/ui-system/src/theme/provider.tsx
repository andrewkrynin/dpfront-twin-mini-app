'use client';

import type { ThemeProviderProps as NextThemesProviderProps } from 'next-themes';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

export interface ThemeProviderProps extends Omit<NextThemesProviderProps, 'attribute'> {
	children: React.ReactNode;
}

export function ThemeProvider({
	children,
	defaultTheme = 'light',
	enableSystem = false,
	disableTransitionOnChange = false,
	...props
}: ThemeProviderProps) {
	return (
		<NextThemesProvider
			attribute='class'
			defaultTheme={defaultTheme}
			enableSystem={enableSystem}
			disableTransitionOnChange={disableTransitionOnChange}
			{...props}
		>
			{children}
		</NextThemesProvider>
	);
}
