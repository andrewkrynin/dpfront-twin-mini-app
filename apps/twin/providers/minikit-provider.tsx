'use client';

import { MiniKit } from '@worldcoin/minikit-js';
import { type ReactNode, useEffect } from 'react';

interface MiniKitProviderProps {
	children: ReactNode;
}

export default function MiniKitProvider({ children }: MiniKitProviderProps) {
	useEffect(() => {
		const appId = process.env.NEXT_PUBLIC_WORLD_APP_ID;

		if (!appId) {
			return;
		}

		MiniKit.install(appId);
	}, []);

	return <>{children}</>;
}
