import { type ApiClient, apiClient } from '@dpfront/core/api';
import type { ApiResult } from '@dpfront/core/lib/api/types';
import type { MissionsResponse } from './missions.types';

export class MissionsService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	async getMissions(): ApiResult<MissionsResponse> {
		return this.apiClient.get<MissionsResponse>('/v2/missions?grouped=true');
	}
}

export const missionsService = new MissionsService(apiClient);
