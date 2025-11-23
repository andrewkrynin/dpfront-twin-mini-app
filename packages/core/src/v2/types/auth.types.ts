import type { User } from '../user/user.types';
import type { Wallet } from './wallet.types';

export interface AuthRequest {
	accessToken: string;
}

export interface AuthResponse {
	accessToken: string;
	expiresIn: string;
	sessionId: string;

	wallet?: Wallet;
	user: User;
}

export interface AuthError {
	message: string;
	code?: string;
	status?: number;
}

export interface ApiErrorResponse {
	error: string | AuthError;
	status: number;
}

export interface StoredAuthData {
	accessToken: string;
	sessionId: string;
	user: User;
	expiresAt: number;
}

// World Auth types (DEPRECATED - use World ID instead)
export interface WorldAuthNonceResponse {
	nonce: string;
}

export interface WorldAuthVerifyRequest {
	payload: {
		status: 'success';
		message: string;
		signature: string;
		address: string;
		version: number;
	};
	nonce: string;
}

export interface WorldAuthVerifyResponse {
	isValid: boolean;
	accessToken?: string;
	sessionId?: string;
	user?: User;
	wallet?: Wallet;
}

export interface WorldAuthErrorResponse {
	status: 'error';
	isValid: false;
	message: string;
}

// World ID types (NEW - recommended approach)
export interface WorldIdVerifyRequest {
	payload: Record<string, unknown>; // ISuccessResult from @worldcoin/minikit-js
	action: string;
	signal?: string;
}

export interface WorldIdVerifyResponse {
	isValid: boolean;
	accessToken?: string;
	sessionId?: string;
	user?: User;
	nullifier_hash?: string;
	verification_level?: 'orb' | 'device';
}

export interface WorldIdErrorResponse {
	isValid: false;
	message: string;
	code?: string;
}
