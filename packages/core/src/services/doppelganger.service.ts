import { type ApiClient, apiClient } from '@dpfront/core/api';
import type { ApiResult } from '@dpfront/core/lib/api/types';
import type { IDoppelganger } from '@dpfront/core/types';
import { toast } from 'sonner';

export class DoppelgangerService {
	private apiClient: ApiClient;

	constructor(apiClient: ApiClient) {
		this.apiClient = apiClient;
	}

	getDoppelgangersPrivate = async (): ApiResult<IDoppelganger[]> => {
		try {
			const response = await this.apiClient.get(`/v2/doppelgangers`);
			return response;
		} catch (error: unknown) {
			if (error instanceof Error) {
				toast.error(error.message);
				throw error;
			}

			throw new Error('An unknown error occurred while fetching doppelgangers');
		}
	};

	getDoppelgangersPublic = async (): ApiResult<IDoppelganger[]> => {
		try {
			const response = await this.apiClient.get(`/v2/doppelgangers/public`);
			return response;
		} catch (error: unknown) {
			if (error instanceof Error) {
				toast.error(error.message);
				throw error;
			}

			throw new Error('An unknown error occurred while fetching doppelgangers');
		}
	};

	getDoppelgangerById = async (doppelgangerId: number): ApiResult<IDoppelganger> => {
		try {
			const response = await this.apiClient.get(`/v2/doppelgangers/${doppelgangerId}`);
			return response;
		} catch (error: unknown) {
			if (error instanceof Error) {
				toast.error(error.message);
				throw error;
			}

			throw new Error('An unknown error occurred while fetching the doppelganger');
		}
	};
}

export const doppelgangerService = new DoppelgangerService(apiClient);
