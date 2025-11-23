export interface ApiError extends Error {
	error?: string;
	message: string;
	statusCode?: number;
	details?: unknown;
}

export const isApiError = (error: unknown): error is ApiError => {
	return error instanceof Error;
};

export const getErrorMessage = (error: unknown): string => {
	if (isApiError(error)) {
		return error.error || error.message;
	}
	return 'An unexpected error occurred';
};
