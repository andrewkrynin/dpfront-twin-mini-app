export interface FcmToken {
	id: string;
	platform: 'ios' | 'android' | 'web' | null;
	deviceName: string | null;
	createdAt: string;
	lastUsedAt: string;
	isActive: boolean;
}
