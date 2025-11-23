import { AxiosError } from 'axios';

/**
 * Error types for API errors
 */
export enum ErrorType {
	NETWORK = 'network',
	AUTHENTICATION = 'authentication',
	AUTHORIZATION = 'authorization',
	VALIDATION = 'validation',
	NOT_FOUND = 'not_found',
	SERVER = 'server',
	UNKNOWN = 'unknown',
}

/**
 * Error details with type and message
 */
export interface ErrorDetails {
	type: ErrorType;
	message: string;
	originalError?: any;
	statusCode?: number;
	validationErrors?: Record<string, string[]>;
}

/**
 * Determines the type of error based on the status code
 */
export function getErrorType(statusCode?: number): ErrorType {
	if (!statusCode) return ErrorType.NETWORK;

	switch (statusCode) {
		case 401:
			return ErrorType.AUTHENTICATION;
		case 403:
			return ErrorType.AUTHORIZATION;
		case 404:
			return ErrorType.NOT_FOUND;
		case 422:
			return ErrorType.VALIDATION;
		case 500:
		case 502:
		case 503:
		case 504:
			return ErrorType.SERVER;
		default:
			return ErrorType.UNKNOWN;
	}
}

/**
 * Gets a user-friendly error message based on the error type
 */
export function getErrorMessage(error: AxiosError): string {
	// Try to get the error message from the response
	const responseData = error.response?.data as any;
	if (responseData?.message) {
		return responseData.message;
	}

	// Default messages based on status code
	const statusCode = error.response?.status;
	switch (statusCode) {
		case 401:
			return 'Your session has expired. Please log in again.';
		case 403:
			return 'You do not have permission to perform this action.';
		case 404:
			return 'The requested resource was not found.';
		case 422:
			return 'The provided data is invalid.';
		case 500:
		case 502:
		case 503:
		case 504:
			return 'A server error occurred. Please try again later.';
		default:
			return error.message || 'An unknown error occurred.';
	}
}

/**
 * Extracts validation errors from the response
 */
export function getValidationErrors(error: AxiosError): Record<string, string[]> | undefined {
	const responseData = error.response?.data as any;
	return responseData?.errors;
}

/**
 * Processes an API error and returns structured error details
 */
export function processApiError(error: any): ErrorDetails {
	if (error instanceof AxiosError) {
		const statusCode = error.response?.status;
		const type = getErrorType(statusCode);
		const message = getErrorMessage(error);
		const validationErrors = type === ErrorType.VALIDATION ? getValidationErrors(error) : undefined;

		return {
			type,
			message,
			originalError: error,
			statusCode,
			validationErrors,
		};
	}

	// Handle non-Axios errors
	return {
		type: ErrorType.UNKNOWN,
		message: error?.message || 'An unknown error occurred',
		originalError: error,
	};
}

/**
 * Global error handler that can be used in catch blocks
 * Note: UI notifications should be handled by the consumer
 */
export function handleApiError(error: any): ErrorDetails {
	const errorDetails = processApiError(error);

	// Log the error for debugging
	console.error('API Error:', errorDetails);

	// Handle authentication errors by redirecting to login
	if (errorDetails.type === ErrorType.AUTHENTICATION && typeof window !== 'undefined') {
		try {
			localStorage.clear();
		} catch (e) {
			console.error('Ошибка очистки localStorage', e);
		}
		try {
			sessionStorage.clear();
		} catch (e) {
			console.error('Ошибка очистки sessionStorage', e);
		}
		try {
			document.cookie.split(';').forEach((cookie) => {
				document.cookie = cookie.replace(/^ +/, '').replace(/=.*/, `=;expires=${new Date(0).toUTCString()};path=/`);
			});
		} catch (e) {
			console.error('Ошибка очистки cookies', e);
		}
		// Редирект на главную страницу
		setTimeout(() => {
			window.location.href = '/';
		}, 1500);
	}

	return errorDetails;
}

/**
 * Hook-friendly error handler that returns the error details
 */
export function handleHookError(error: any, setError?: (message: string) => void): ErrorDetails {
	const errorDetails = processApiError(error);

	// Log the error for debugging
	console.error('API Error in hook:', errorDetails);

	// Set the error message if a setter is provided
	if (setError) {
		setError(errorDetails.message);
	}

	// Handle authentication errors by redirecting to login
	if (errorDetails.type === ErrorType.AUTHENTICATION && typeof window !== 'undefined') {
		// Redirect to login page after a short delay
		setTimeout(() => {
			window.location.href = '/';
		}, 1500);
	}

	return errorDetails;
}
