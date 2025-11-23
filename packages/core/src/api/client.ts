import { handleApiError } from '@dpfront/core/lib/api/error-handler';
import {
	type ApiResult,
	type ApiClientConfig as BaseApiClientConfig,
	extractData,
	type SSEStreamConfig,
	type SSEStreamController,
} from '@dpfront/core/lib/api/types';
import { createApiInstance } from '@dpfront/core/lib/axios/instance';
import { tokenUtils } from '@dpfront/core/utils/token';
import type { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

/**
 * Extended configuration options for the API client
 */
export interface ApiClientConfig extends BaseApiClientConfig {
	/**
	 * Whether requests require authentication by default
	 */
	requiresAuth?: boolean;
	/**
	 * Number of retry attempts for failed requests
	 */
	retryAttempts?: number;
	/**
	 * Delay between retry attempts in milliseconds
	 */
	retryDelay?: number;
}

/**
 * Extended request configuration with response options
 */
export interface ExtendedRequestConfig extends AxiosRequestConfig {
	/**
	 * Whether to return full response info including status, headers, etc.
	 */
	returnFullResponse?: boolean;
}

export class ApiClient {
	private client: AxiosInstance;
	private config: ApiClientConfig;

	/**
	 * Create a new API client
	 * @param config Configuration options
	 */
	constructor(config: ApiClientConfig) {
		this.config = {
			requiresAuth: true,
			retryAttempts: 1,
			retryDelay: 1000,
			...config,
		};

		this.client = createApiInstance(config.baseURL + '/api', {
			timeout: config.timeout || 30000,
			headers: config.headers,
			withCredentials: true,
		});

		// Initialize auth token if available
		if (this.config.requiresAuth) {
			const token = tokenUtils.getToken();
			if (token) {
				this.setAuthToken(token);
			}
		}
	}

	/**
	 * Set authorization token for requests
	 * @param token Authorization token
	 */
	setAuthToken(token: string): void {
		this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
	}

	/**
	 * Clear authorization token
	 */
	clearAuthToken(): void {
		delete this.client.defaults.headers.common['Authorization'];
	}

	/**
	 * Get the base URL for the API
	 * @returns The base URL
	 */
	getBaseUrl(): string {
		return this.config.baseURL + '/api';
	}

	/**
	 * Make a GET request
	 * @param url Request URL
	 * @param config Request configuration
	 * @returns Promise with response data
	 */
	async get<T = any>(url: string, config?: ExtendedRequestConfig): ApiResult<T> {
		try {
			this.logRequest('GET', url);
			const response = await this.executeWithRetry(() => this.client.get<T>(url, config));
			this.logResponse('GET', url, response);

			if (config?.returnFullResponse) {
				return {
					data: response.data,
					status: response.status,
					success: response.status >= 200 && response.status < 300,
					message: (response.data as any)?.message || 'Success',
					headers: response.headers,
				} as any;
			}

			return extractData(response);
		} catch (error) {
			this.logError('GET', url, error);

			if (config?.returnFullResponse) {
				const axiosError = error as AxiosError;
				return {
					data: axiosError.response?.data || null,
					status: axiosError.response?.status || 500,
					success: false,
					message: (axiosError.response?.data as any)?.message || axiosError.message || 'An error occurred',
					headers: axiosError.response?.headers || {},
				} as any;
			}

			const errorDetails = handleApiError(error as AxiosError);
			throw errorDetails.originalError || new Error(errorDetails.message);
		}
	}

	/**
	 * Make a POST request
	 * @param url Request URL
	 * @param data Request data
	 * @param config Request configuration
	 * @returns Promise with response data
	 */
	async post<T = any>(url: string, data?: any, config?: ExtendedRequestConfig): ApiResult<T> {
		try {
			this.logRequest('POST', url, data);
			const response = await this.executeWithRetry(() => this.client.post<T>(url, data, config));
			this.logResponse('POST', url, response);

			if (config?.returnFullResponse) {
				return {
					data: response.data,
					status: response.status,
					success: response.status >= 200 && response.status < 300,
					message: (response.data as any)?.message || 'Success',
					headers: response.headers,
				} as any;
			}

			return extractData(response);
		} catch (error) {
			this.logError('POST', url, error);

			if (config?.returnFullResponse) {
				const axiosError = error as AxiosError;
				return {
					data: axiosError.response?.data || null,
					status: axiosError.response?.status || 500,
					success: false,
					message: (axiosError.response?.data as any)?.message || axiosError.message || 'An error occurred',
					headers: axiosError.response?.headers || {},
				} as any;
			}

			const errorDetails = handleApiError(error as AxiosError);
			throw errorDetails.originalError || new Error(errorDetails.message);
		}
	}

	/**
	 * Make a PUT request
	 * @param url Request URL
	 * @param data Request data
	 * @param config Request configuration
	 * @returns Promise with response data
	 */
	async put<T = any>(url: string, data?: any, config?: ExtendedRequestConfig): ApiResult<T> {
		try {
			this.logRequest('PUT', url, data);
			const response = await this.executeWithRetry(() => this.client.put<T>(url, data, config));
			this.logResponse('PUT', url, response);

			if (config?.returnFullResponse) {
				return {
					data: response.data,
					status: response.status,
					success: response.status >= 200 && response.status < 300,
					message: (response.data as any)?.message || 'Success',
					headers: response.headers,
				} as any;
			}

			return extractData(response);
		} catch (error) {
			this.logError('PUT', url, error);

			if (config?.returnFullResponse) {
				const axiosError = error as AxiosError;
				return {
					data: axiosError.response?.data || null,
					status: axiosError.response?.status || 500,
					success: false,
					message: (axiosError.response?.data as any)?.message || axiosError.message || 'An error occurred',
					headers: axiosError.response?.headers || {},
				} as any;
			}

			const errorDetails = handleApiError(error as AxiosError);
			throw errorDetails.originalError || new Error(errorDetails.message);
		}
	}

	/**
	 * Make a DELETE request
	 * @param url Request URL
	 * @param config Request configuration
	 * @returns Promise with response data
	 */
	async delete<T = any>(url: string, config?: ExtendedRequestConfig): ApiResult<T> {
		try {
			this.logRequest('DELETE', url);
			const response = await this.executeWithRetry(() => this.client.delete<T>(url, config));
			this.logResponse('DELETE', url, response);

			if (config?.returnFullResponse) {
				return {
					data: response.data,
					status: response.status,
					success: response.status >= 200 && response.status < 300,
					message: (response.data as any)?.message || 'Success',
					headers: response.headers,
				} as any;
			}

			return extractData(response);
		} catch (error) {
			this.logError('DELETE', url, error);

			if (config?.returnFullResponse) {
				const axiosError = error as AxiosError;
				return {
					data: axiosError.response?.data || null,
					status: axiosError.response?.status || 500,
					success: false,
					message: (axiosError.response?.data as any)?.message || axiosError.message || 'An error occurred',
					headers: axiosError.response?.headers || {},
				} as any;
			}

			const errorDetails = handleApiError(error as AxiosError);
			throw errorDetails.originalError || new Error(errorDetails.message);
		}
	}

	/**
	 * Make a PATCH request
	 * @param url Request URL
	 * @param data Request data
	 * @param config Request configuration
	 * @returns Promise with response data
	 */
	async patch<T = any>(url: string, data?: any, config?: ExtendedRequestConfig): ApiResult<T> {
		try {
			this.logRequest('PATCH', url, data);
			const response = await this.executeWithRetry(() => this.client.patch<T>(url, data, config));
			this.logResponse('PATCH', url, response);

			if (config?.returnFullResponse) {
				return {
					data: response.data,
					status: response.status,
					success: response.status >= 200 && response.status < 300,
					message: (response.data as any)?.message || 'Success',
					headers: response.headers,
				} as any;
			}

			return extractData(response);
		} catch (error) {
			this.logError('PATCH', url, error);

			if (config?.returnFullResponse) {
				const axiosError = error as AxiosError;
				return {
					data: axiosError.response?.data || null,
					status: axiosError.response?.status || 500,
					success: false,
					message: (axiosError.response?.data as any)?.message || axiosError.message || 'An error occurred',
					headers: axiosError.response?.headers || {},
				} as any;
			}

			const errorDetails = handleApiError(error as AxiosError);
			throw errorDetails.originalError || new Error(errorDetails.message);
		}
	}

	/**
	 * Logs API request details
	 */
	private logRequest(method: string, url: string, data?: any): void {
		if (process.env.NODE_ENV !== 'production') {
			console.log(`🌐 API Request: ${method} ${url}`, data ? { data } : '');
		}
	}

	/**
	 * Logs API response details
	 */
	private logResponse(method: string, url: string, response: AxiosResponse): void {
		if (process.env.NODE_ENV !== 'production') {
			console.log(`✅ API Response: ${method} ${url}`, {
				status: response.status,
				data: response.data,
			});
		}
	}

	/**
	 * Logs API error details
	 */
	private logError(method: string, url: string, error: any): void {
		if (process.env.NODE_ENV !== 'production') {
			console.error(`❌ API Error: ${method} ${url}`, error);
		}
	}

	/**
	 * Executes a request with retry logic
	 * @private
	 */
	private async executeWithRetry<T>(
		requestFn: () => Promise<AxiosResponse<T>>,
		attempt: number = 1,
	): Promise<AxiosResponse<T>> {
		try {
			return await requestFn();
		} catch (error: any) {
			if (this.shouldRetry(error) && attempt < (this.config.retryAttempts || 1)) {
				await this.delay(this.config.retryDelay || 1000);
				return this.executeWithRetry(requestFn, attempt + 1);
			}
			throw error;
		}
	}

	/**
	 * Determines if a request should be retried based on the error
	 * @private
	 */
	private shouldRetry(error: any): boolean {
		// Retry on network errors and 5xx server errors
		return !error.response || (error.response.status >= 500 && error.response.status < 600);
	}

	/**
	 * Creates a delay promise
	 * @private
	 */
	private delay(ms: number): Promise<void> {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	/**
	 * Create a Server-Sent Events (SSE) stream
	 * @param url Request URL (relative to base URL)
	 * @param data Request body
	 * @param config Stream event handlers
	 * @returns Stream controller for managing the stream
	 */
	async streamSSE<T = any>(url: string, data?: any, config?: SSEStreamConfig<T>): Promise<SSEStreamController> {
		const abortController = new AbortController();
		const fullUrl = `${this.getBaseUrl()}${url}`;

		// Build headers with auth token
		const headers: HeadersInit = {
			'Content-Type': 'application/json',
			Accept: 'text/event-stream',
		};

		// Reuse existing auth token from Axios instance
		const authHeader = this.client.defaults.headers.common['Authorization'];
		if (authHeader) {
			headers['Authorization'] = authHeader as string;
		}

		// Log request
		this.logRequest('SSE', url, data);

		// Start streaming in background
		(async () => {
			try {
				const response = await fetch(fullUrl, {
					method: 'POST',
					headers,
					body: data ? JSON.stringify(data) : undefined,
					signal: abortController.signal,
					credentials: 'include',
				});

				if (!response.ok) {
					const errorText = await response.text();
					throw new Error(`SSE request failed with status ${response.status}: ${errorText || response.statusText}`);
				}

				await this.processSSEStream(response, config);
			} catch (error) {
				// Don't report AbortError as real errors
				if (error instanceof Error && error.name !== 'AbortError') {
					this.logError('SSE', url, error);
					config?.onError?.(error);
				}
			}
		})();

		// Return controller for stream management
		return {
			abort: () => {
				abortController.abort();
			},
			isActive: () => !abortController.signal.aborted,
		};
	}

	/**
	 * Process SSE stream from response
	 * @private
	 */
	private async processSSEStream<T>(response: Response, config?: SSEStreamConfig<T>): Promise<void> {
		const reader = response.body?.getReader();
		if (!reader) {
			throw new Error('Response body is null');
		}

		const decoder = new TextDecoder();
		let buffer = '';

		try {
			while (true) {
				const { done, value } = await reader.read();

				if (done) {
					config?.onComplete?.();
					break;
				}

				// Decode chunk and add to buffer
				const chunk = decoder.decode(value, { stream: true });
				buffer += chunk;

				// Split by newlines to get complete SSE messages
				const lines = buffer.split('\n');
				buffer = lines.pop() || ''; // Keep incomplete line in buffer

				// Process each complete line
				for (const line of lines) {
					if (line.startsWith('data: ')) {
						try {
							const jsonStr = line.slice(6).trim();
							if (jsonStr) {
								const data = JSON.parse(jsonStr) as T;
								config?.onEvent?.(data);
							}
						} catch (e) {
							console.error('Failed to parse SSE data:', e, 'Line:', line);
						}
					}
				}
			}
		} catch (error) {
			if (error instanceof Error && error.name !== 'AbortError') {
				config?.onError?.(error);
			}
			throw error;
		} finally {
			reader.releaseLock();
		}
	}
}

export const apiClient = new ApiClient({
	baseURL: process.env.NEXT_PUBLIC_API_BASE_URL_SERVER || '',
});
