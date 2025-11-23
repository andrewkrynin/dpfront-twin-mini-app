export enum ConnectionStatus {
  CONNECTED = 'connected',
  PROCESSED = 'processed',
  UNCONNECTED = 'unconnected',
}

export interface User {
  id: number;
  description: string;
  fullName: string;
  username: string;
  email: string;
  nearAccountId: string | null;
  avatar: string;
  googleId: string;
  twitterRefreshToken: string | null;
  twitterUserId: string | null;
  twitterUsername: string | null;
  appleId: string | null;
  tikTokUsername: string | null;
  points: number;
  phone: string | null;
  chatbotId: string | null;
  twitterAccountId: string | null;
  twitterConnectionStatus: ConnectionStatus;
  instagramConnectionStatus: ConnectionStatus;
  telegramConnectionStatus: ConnectionStatus;
  fcmToken: string | null;
  isAdmin: boolean;
  referrerId: number | null;
  deletedAt: string | null;
  isTelegramConnected: boolean;
  isInstagramConnected: boolean;
  isFacebookConnected: boolean;
  isDiscordConnected: boolean;
  isGoogleConnected: boolean;
}
