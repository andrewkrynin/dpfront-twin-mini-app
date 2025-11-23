import { type ApiClient, apiClient } from '@dpfront/core/api';
import type { ApiResponse, ApiResult } from '@dpfront/core/lib/api/types';
import type { User } from './user.types';

export class UserService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	async getUserMe(): ApiResult<User> {
		return this.apiClient.get<ApiResult<User>>('/user/me');
	}

	async deleteUserAccount(): ApiResult<null> {
		return this.apiClient.delete<ApiResult<null>>('/user/me');
	}

	async updateUserProfile(formData: FormData, returnFullResponse?: boolean): ApiResult<ApiResponse<User>> {
		return this.apiClient.patch<ApiResponse<User>>('/user/form', formData, {
			headers: {
				'Content-Type': 'multipart/form-data',
			},
			returnFullResponse,
		});
	}
}

export const userService = new UserService(apiClient);
