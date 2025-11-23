import type { VerificationLevel } from '@worldcoin/minikit-js';

/**
 * World ID verification payload from MiniKit
 */
export interface WorldIdVerifyPayload {
	proof: string;
	merkle_root: string;
	nullifier_hash: string;
	verification_level: VerificationLevel;
	status: 'success' | 'error';
}

/**
 * Request body for World ID verification API
 */
export interface WorldIdVerifyRequest {
	payload: WorldIdVerifyPayload;
	action: string;
	signal?: string;
}

/**
 * Backend verification response
 */
export interface WorldIdVerifyResponse {
	isValid: boolean;
	user?: {
		id: string;
		fullName?: string;
		username?: string;
		email?: string;
	};
	sessionId?: string;
	accessToken?: string;
	wallet?: {
		nullifierHash: string;
		verificationLevel: VerificationLevel;
		type: string;
		address?: string;
	};
	message?: string;
}

/**
 * API response for World ID verification
 */
export interface WorldIdApiResponse {
	status: 'success' | 'error';
	isValid: boolean;
	user?: WorldIdVerifyResponse['user'];
	sessionId?: string;
	accessToken?: string;
	wallet?: WorldIdVerifyResponse['wallet'];
	message?: string;
}

/**
 * World ID user state
 */
export interface WorldIdUser {
	nullifierHash: string;
	verificationLevel: VerificationLevel;
}