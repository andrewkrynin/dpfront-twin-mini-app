import { ApiResponse, ApiResult } from '../lib/api/types';
import { ApiClient, apiClient } from '@dpfront/core/api';

export interface TwitterCallbackRequest {
  code: string;
  state: string;
}

export interface TwitterCallbackResponse
  extends ApiResponse<{
    success: boolean;
    message?: string;
    user?: {
      id: number;
      twitterAccountId?: string;
      twitterUsername?: string;
    };
  }> {
}


/**
 * Service for vault-related API endpoints
 */
export class VaultService {
  private apiClient: ApiClient;

  twitter = {
    callback: async (request: TwitterCallbackRequest): ApiResult<TwitterCallbackResponse> => {
      const { code, state } = request;
      const redirectUri = window.location.origin + '/twitter-callback';
      const response = await this.apiClient.get<TwitterCallbackResponse>(
        `/vault/twitter/callback?code=${code}&state=${state}&redirect_uri=${encodeURIComponent(redirectUri)}`,
      );
      console.log('response', response);
      return response;
    },
  };
  
  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }
}

export const vaultService = new VaultService(apiClient);
