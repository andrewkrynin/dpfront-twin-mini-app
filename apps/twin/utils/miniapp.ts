/**
 * Utilities for Mini App integrations (World App, Telegram)
 */

/**
 * Check if running in Telegram Mini App
 */
export function isTelegramMiniApp(): boolean {
	return typeof window !== 'undefined' && !!(window as any).Telegram?.WebApp;
}

/**
 * Check if running in World Mini App
 */
export function isWorldMiniApp(): boolean {
	return typeof window !== 'undefined' && typeof (window as any).MiniKit !== 'undefined';
}

/**
 * Check if running in any Mini App environment
 */
export function isInMiniApp(): boolean {
	return isTelegramMiniApp() || isWorldMiniApp();
}

/**
 * Get the deep link URL for returning to the Mini App
 * @param path - The path within the app to return to (default: '/')
 * @param params - Additional URL parameters
 */
export function getMiniAppDeepLink(path = '/', params?: Record<string, string>): string {
	const url = new URL(window.location.origin + path);

	if (params) {
		Object.entries(params).forEach(([key, value]) => {
			url.searchParams.set(key, value);
		});
	}

	return url.toString();
}

/**
 * Open URL in external browser with proper Mini App handling
 * @param url - The URL to open
 * @param returnPath - Path to return to in the Mini App
 */
export function openExternalUrl(url: string, returnPath = '/'): void {
	if (isTelegramMiniApp()) {
		// Telegram Mini App: use openLink to open in in-app browser
		(window as any).Telegram.WebApp.openLink(url);
	} else if (isWorldMiniApp()) {
		// World Mini App: open in external browser
		// User will return via deep link after authentication
		window.location.href = url;
	} else {
		// Regular web browser
		window.location.href = url;
	}
}

/**
 * Get the current Mini App platform
 */
export function getMiniAppPlatform(): 'telegram' | 'world' | 'web' {
	if (isTelegramMiniApp()) return 'telegram';
	if (isWorldMiniApp()) return 'world';
	return 'web';
}

/**
 * Close the current Mini App or navigate back
 */
export function closeMiniApp(): void {
	if (isTelegramMiniApp()) {
		(window as any).Telegram.WebApp.close();
	} else if (isWorldMiniApp()) {
		// World Mini App doesn't have a close method, navigate to root
		window.location.href = '/';
	} else {
		// Regular web browser, go back
		window.history.back();
	}
}

/**
 * Show a confirmation dialog using Mini App native UI if available
 */
export function showConfirm(message: string): Promise<boolean> {
	if (isTelegramMiniApp()) {
		return new Promise((resolve) => {
			(window as any).Telegram.WebApp.showConfirm(message, resolve);
		});
	} else {
		return Promise.resolve(window.confirm(message));
	}
}

/**
 * Haptic feedback for Mini Apps
 */
export function hapticFeedback(type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error' = 'light'): void {
	if (isTelegramMiniApp()) {
		const telegram = (window as any).Telegram.WebApp;
		switch (type) {
			case 'light':
			case 'medium':
			case 'heavy':
				telegram.HapticFeedback?.impactOccurred?.(type);
				break;
			case 'success':
			case 'warning':
			case 'error':
				telegram.HapticFeedback?.notificationOccurred?.(type);
				break;
		}
	}
	// World Mini App doesn't support haptic feedback yet
}
