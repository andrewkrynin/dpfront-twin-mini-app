'use client';

import { Web3Provider } from '@dpfront/core/web3/provider';
import { ThemeProvider } from '@dpfront/ui-system/theme/provider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type * as React from 'react';
import { Toaster } from 'sonner';
import PrivyProvider from '@/providers/privy-provider';
import { UserInitializer } from '../components/UserInitializer';
import { MantineThemeProvider } from './mantine-provider';
import MiniKitProvider from './minikit-provider';

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: 1000 * 60 * 5,
			retry: 1,
		},
		mutations: {
			retry: 1,
		},
	},
});

export function Providers({ children }: { children: React.ReactNode }) {
	return (
		<MiniKitProvider>
			<ThemeProvider>
				<MantineThemeProvider>
					<Web3Provider>
						<PrivyProvider>
							<QueryClientProvider client={queryClient}>
								<UserInitializer />
								<Toaster
									position='top-right'
									richColors
								/>
								{children}
							</QueryClientProvider>
						</PrivyProvider>
					</Web3Provider>
				</MantineThemeProvider>
			</ThemeProvider>
		</MiniKitProvider>
	);
}
