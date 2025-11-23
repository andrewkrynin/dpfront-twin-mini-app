'use client';

import { createConfig } from '@privy-io/wagmi';
import { QueryClient } from '@tanstack/react-query';
import type { Chain } from 'viem';
import { http } from 'viem';
import { bsc, mainnet, sepolia } from 'viem/chains';

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || '';
const queryClient = new QueryClient();

const bscMainnet: Chain = {
	...bsc,
	rpcUrls: {
		default: {
			http: ['https://bsc-dataseed.binance.org/'],
		},
		public: {
			http: ['https://bsc-dataseed.binance.org/'],
		},
	},
};

const torusMainnet: Chain = {
	id: 8192,
	name: 'Torus Chain',
	nativeCurrency: {
		decimals: 18,
		name: 'Torus Finance',
		symbol: 'TQF',
	},
	rpcUrls: {
		default: {
			http: ['https://rpc.toruschain.com'],
		},
		public: {
			http: ['https://rpc.toruschain.com'],
		},
	},
	blockExplorers: {
		default: {
			name: 'TorusScan',
			url: 'https://toruschain.com',
		},
	},
};

const wagmiConfig = createConfig({
	chains: [mainnet, sepolia, bscMainnet, torusMainnet],
	transports: {
		[mainnet.id]: http(),
		[sepolia.id]: http(),
		[bscMainnet.id]: http(),
		[torusMainnet.id]: http(),
	},
});

export { wagmiConfig, queryClient, bscMainnet, torusMainnet, projectId };
