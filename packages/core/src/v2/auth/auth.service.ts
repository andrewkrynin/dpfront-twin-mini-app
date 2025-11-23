import { type ApiClient, apiClient } from '@dpfront/core/api';
import type { ApiResult } from '@dpfront/core/lib/api/types';
import { tokenUtils } from '@dpfront/core/utils/token';
import type { AuthResponse, WorldIdVerifyRequest, WorldIdVerifyResponse } from '../types/auth.types';

export class AuthService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	async verifyPrivyToken(privyToken: string): ApiResult<AuthResponse> {
		const response = await this.apiClient.post<AuthResponse>('/auth/privy/verify', {
			accessToken: privyToken,
		});

		if (response.accessToken) {
			tokenUtils.setToken(response.accessToken);
		}

		return response;
	}

	async revokeSession(sessionId: string): ApiResult<void> {
		return this.apiClient.delete(`/auth/privy/sessions/revoke?sessionId=${sessionId}`);
	}

	// World ID methods
	async verifyWorldId(request: WorldIdVerifyRequest): ApiResult<WorldIdVerifyResponse> {
		const response = await this.apiClient.post<WorldIdVerifyResponse>('/v2/auth/world/verify-world-id', request);

		if (response.accessToken) {
			tokenUtils.setToken(response.accessToken);
		}

		return response;
	}

	async revokeWorldIdSession(sessionId: string): ApiResult<void> {
		return this.apiClient.delete(`/v2/auth/world-id/sessions/revoke?sessionId=${sessionId}`);
	}
}

export const authService = new AuthService(apiClient);
