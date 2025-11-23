import { type ApiClient, apiClient } from '@dpfront/core/api';
import type { ApiResult } from '@dpfront/core/lib/api/types';
import type { GetOrCreateNormalizedUserResponse, NormalizedUserParams } from './media.types';

export class MediaService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	async normalizedUser({ username, platform }: NormalizedUserParams): ApiResult<GetOrCreateNormalizedUserResponse> {
		return await this.apiClient.put<GetOrCreateNormalizedUserResponse>('/v2/media/normalized/users', {
			username,
			platform,
		});
	}
}

export const mediaService = new MediaService(apiClient);
