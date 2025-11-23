import type { ApiResult } from '@dpfront/core/lib/api/types';
import { tokenUtils } from '@dpfront/core/utils/token';
import { type ApiClient, apiClient } from '../api';

export interface NearAuthRequest {
	accountId: string;
	allKeys?: string;
	publicKey?: string;
}

export interface NearAuthResponse {
	accessToken: string;
	user: any;
}

export interface WalletAuthRequest {
	skip?: boolean;

	[key: string]: any;
}

export interface WalletAuthResponse {
	accessToken: string;
	user: any;
}

export interface GoogleAuthInitRequest {
	redirect: string;
}

export interface GoogleAuthResponse {
	url: string;
}

export interface GoogleAuthCallbackResponse {
	accessToken: string;
	expiresIn: string;
	user: {
		walletAddress: string;
		id: number;
		fullName: string;
		username: string;
		email: string;
		nearAccountId: string;
		avatar: string;
		facebookId: string;
		facebookAccessToken: string;
		twitterUserId: string;
		twitterUsername: string;
		telegramId: string;
		points: number;
		isTelegramConnected: boolean;
		isInstagramConnected: boolean;
		twitterConnectionStatus: string;
		instagramConnectionStatus: string;
		telegramConnectionStatus: string;
		fcmToken: string;
		isAdmin: boolean;
	};
}

export interface FacebookLoginRequest {
	accessToken: string;
}

export interface FacebookLoginResponse {
	accessToken: string;
	user: any;
}

export interface EmailOtpSendRequest {
	email: string;
}

export interface EmailOtpSendResponse {
	token: string;
}

export interface EmailOtpVerifyRequest {
	token: string;
	code: string;
}

export interface EmailOtpVerifyResponse {
	accessToken: string;
	user: any;
}

/**
 * Service for authentication-related API endpoints
 */
export class AuthService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	/**
	 * Authenticate with NEAR wallet
	 */
	async authNear(request: NearAuthRequest): ApiResult<NearAuthResponse> {
		const { accountId, allKeys, publicKey } = request;
		const fetchUrl = `/auth/near?account_id=${accountId}&all_keys=${allKeys || publicKey}`;

		try {
			const response = await this.apiClient.get<NearAuthResponse>(fetchUrl);

			if (response.accessToken) {
				tokenUtils.setToken(response.accessToken);
			}

			return response;
		} catch (error) {
			console.error('Auth request failed:', error);
			throw error;
		}
	}

	/**
	 * Authenticate with wallet
	 */
	async walletAuth(request: WalletAuthRequest): ApiResult<WalletAuthResponse> {
		const headers = request.skip ? { 'X-Skip-Auth': 'true' } : undefined;
		const response = await this.apiClient.post<WalletAuthResponse>('/auth/wallet', request, { headers });

		if (response.accessToken) {
			tokenUtils.setToken(response.accessToken);
		}

		return response;
	}

	/**
	 * Initialize Google authentication
	 */
	async googleInit(request: GoogleAuthInitRequest): ApiResult<GoogleAuthResponse> {
		return this.apiClient.get<GoogleAuthResponse>('/auth/google/init', {
			params: { redirect: request.redirect },
		});
	}

	/**
	 * Google authentication callback
	 */
	async googleAuth(code: string): ApiResult<GoogleAuthCallbackResponse> {
		const response = await this.apiClient.get<GoogleAuthCallbackResponse>('/auth/google/auth', {
			params: { code, redirect: window.location.origin + '/auth/google' },
		});

		if (response.accessToken) {
			tokenUtils.setToken(response.accessToken);
		}

		return response;
	}

	/**
	 * Initialize X (Twitter) authentication
	 * @param callbackUrl - Optional custom callback URL (defaults to /twitter-callback)
	 */
	async xInit(callbackUrl?: string): Promise<void> {
		const callback = callbackUrl || window.location.origin + '/twitter-callback';
		const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL_WEB || window.location.origin;
		const authUrl = `${baseUrl}/api/v2/auth/twitter/init?callback_url=${encodeURIComponent(callback)}`;

		// Check if Telegram WebApp is available
		if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
			// Telegram Mini App: use openLink to open in in-app browser
			(window as any).Telegram.WebApp.openLink(authUrl);
		} else {
			// World Mini App or regular browser: redirect
			// The callback page will handle returning to the app via deep link
			window.location.href = authUrl;
		}
	}

	async xAuth(code: string, state: string, redirectUri?: string): ApiResult<any> {
		// For World Mini App flow, we use /api/twitter/callback
		// For legacy browser flow, we use /twitter-callback
		const callbackUrl = redirectUri || `${window.location.origin}/twitter-callback`;

		const response = await this.apiClient.get<any>('/v2/auth/twitter/callback', {
			params: { code, state, callback_url: encodeURIComponent(callbackUrl) },
		});

		if (response.accessToken) {
			tokenUtils.setToken(response.accessToken);
		}

		return response;
	}

	/**
	 * Login with Facebook
	 */
	async facebookLogin(request: FacebookLoginRequest): ApiResult<FacebookLoginResponse> {
		return this.apiClient.post<FacebookLoginResponse>('/auth/facebook/login', {
			accessToken: request.accessToken,
		});
	}

	/**
	 * Send email OTP
	 */
	async emailOtpSend(request: EmailOtpSendRequest): ApiResult<EmailOtpSendResponse> {
		const response = await this.apiClient.post<EmailOtpSendResponse>('/auth/email/send', {
			email: request.email,
		});

		return response;
	}

	/**
	 * Verify email OTP
	 */
	async emailOtpVerify(request: EmailOtpVerifyRequest, noAuth = true): ApiResult<EmailOtpVerifyResponse> {
		const response = await this.apiClient.post<EmailOtpVerifyResponse>('/auth/email/code', {
			token: request.token,
			code: request.code,
		});

		if (response.accessToken) {
			tokenUtils.setToken(response.accessToken);
		}

		return response;
	}
}

export const authService = new AuthService(apiClient);
