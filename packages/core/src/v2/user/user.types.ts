export interface User {
	// Primary IDs
	id: number;
	privyUserId: string;
	privyWalletAddress: string | null;
	privyWalletType: string | null;

	// Profile Info
	fullName: string | null;
	username: string | null;
	email: string | null;
	avatar: string | null;
	phone: string | null;

	// Social Auth IDs
	googleId: string | null;
	facebookId: string | null;
	appleSubId: string | null;
	twitterUserId: string | null;
	twitterUsername: string | null;
	telegramId: string | null;

	// Social Connections Status
	twitterConnectionStatus: 'unconnected' | 'connected' | 'processed' | 'disconnected';
	instagramConnectionStatus: 'unconnected' | 'connected' | 'processed' | 'disconnected';
	telegramConnectionStatus: 'unconnected' | 'connected' | 'processed' | 'disconnected';

	// Social Files/Data
	instagramFile: string | null;
	linkedInFile: string | null;
	whatsAppFile: string | null;
	facebookFile: string | null;
	messengerFile: string | null;
	telegramFile: string | null;
	tikTokUsername: string | null;
	telegramAuthSession: string | null;

	// Points & Gamification
	points: number;

	// Agent/AI Related
	doppelgangerId: number | null;
	lastAgentId: string | null;
	persona: string | null;

	// Twitter Account Integration
	twitterAccountId: number | null;

	// Referral System
	referrerId: number | null;

	// Payments
	stripeCustomerId: string | null;

	// Admin Rights
	isAdmin: boolean;

	// Computed Properties (computed on backend)
	isTelegramConnected: boolean;
	isInstagramConnected: boolean;
	isFacebookConnected: boolean;

	// Soft Delete
	deletedAt: Date | null;
}
