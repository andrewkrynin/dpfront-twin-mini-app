'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import React, { type ReactNode } from 'react';
import { type Config, cookieToInitialState, WagmiProvider } from 'wagmi';
import { queryClient, wagmiConfig } from './index';

interface Web3ProviderProps {
	children: ReactNode;
	cookies?: string | null;
}

export function Web3Provider({ children, cookies }: Web3ProviderProps) {
	const initialState = cookies ? cookieToInitialState(wagmiConfig as Config, cookies) : undefined;

	return (
		<WagmiProvider
			config={wagmiConfig as Config}
			initialState={initialState}
		>
			<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
		</WagmiProvider>
	);
}
