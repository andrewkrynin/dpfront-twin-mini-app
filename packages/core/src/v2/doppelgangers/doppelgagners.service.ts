import { type ApiClient, apiClient } from '@dpfront/core/api';
import type { ApiResult } from '@dpfront/core/lib/api/types';
import type {
	CreateDoppelgangerAnswer,
	CreateDoppelgangerParams,
	Doppelganger,
	DoppelgangerProperties,
	SetDoppelgangerSourceParams,
} from './doppelganger.types';

export class DoppelgangersService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	async createDoppelganger({
		ownerServiceUserId,
		doppelgangerProperties,
	}: CreateDoppelgangerParams): ApiResult<CreateDoppelgangerAnswer> {
		return await this.apiClient.post<CreateDoppelgangerAnswer>('/v2/doppelgangers', {
			ownerServiceUserId,
			...doppelgangerProperties,
		});
	}

	async getDoppelgangerById(doppelgangerId: number): ApiResult<Doppelganger> {
		return await this.apiClient.get<Doppelganger>(`/v2/doppelgangers/${doppelgangerId}`);
	}

	async updateDoppelgangerById(
		doppelgangerId: number,
		doppelgangerProperties: DoppelgangerProperties,
	): ApiResult<Doppelganger> {
		return await this.apiClient.patch<Doppelganger>(`/v2/doppelgangers/${doppelgangerId}`, {
			...doppelgangerProperties,
		});
	}

	async deleteDoppelgangerById(doppelgangerId: number): ApiResult<void> {
		return await this.apiClient.delete<void>(`/v2/doppelgangers/${doppelgangerId}`);
	}

	async setDoppelgangerSource(
		doppelgangerId: number,
		sourceParams: SetDoppelgangerSourceParams,
	): ApiResult<void> {
		return await this.apiClient.patch<void>(`/v2/doppelgangers/${doppelgangerId}/source`, sourceParams);
	}
}

export const doppelgangerService = new DoppelgangersService(apiClient);
