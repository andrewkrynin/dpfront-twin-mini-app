'use client';

import { MiniKit } from '@worldcoin/minikit-js';
import { useEffect, useState } from 'react';

interface UseMiniKitReturn {
	isInstalled: boolean;
	isReady: boolean;
}

export function useMiniKit(): UseMiniKitReturn {
	const [isInstalled, setIsInstalled] = useState(false);
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		const installed = MiniKit.isInstalled();
		setIsInstalled(installed);
		setIsReady(true);
	}, []);

	return {
		isInstalled,
		isReady,
	};
}
