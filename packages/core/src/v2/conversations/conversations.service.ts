import { type ApiClient, apiClient } from '@dpfront/core/api';
import type { ApiResult } from '@dpfront/core/lib/api/types';
import type { ConversationsResponse } from '../types/conversations.types';

export class ConversationService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	async getAllConversations(params?: { limit?: number; offset?: number }): ApiResult<ConversationsResponse> {
		const queryParams = new URLSearchParams();
		if (params?.limit) queryParams.append('limit', params.limit.toString());
		if (params?.offset) queryParams.append('offset', params.offset.toString());

		const queryString = queryParams.toString();
		const url = queryString ? `/v2/conversations?${queryString}` : '/v2/conversations';

		return this.apiClient.get<ConversationsResponse>(url);
	}
}

export const conversationServiceV2 = new ConversationService(apiClient);
