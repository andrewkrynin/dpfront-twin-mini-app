import { type ApiClient, apiClient } from '@dpfront/core/api';
import type { ApiResult } from '@dpfront/core/lib/api/types';

export class AgentService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	async getOrCreateDefaultAgent(
		doppelgangerId: number,
		properties: {
			name: string;
			description: string;
			avatarImageUrl: string;
			isPublic: boolean;
		},
	): ApiResult<{ id: number; agentAiId: string }> {
		return this.apiClient.put<{ id: number; agentAiId: string }>(`/v2/agents/default`, {
			doppelgangerId,
			properties,
		});
	}
}

export const agentServiceV2 = new AgentService(apiClient);
