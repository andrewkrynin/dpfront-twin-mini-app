/**
 * Base types and interfaces for the API client
 */
import { AxiosResponse } from 'axios';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface RequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  timeout?: number;
  retryAttempts?: number;
  retryDelay?: number;
}

export interface ApiResponse<T = any> {
  data: T;
  status: number;
  headers: Record<string, string>;
  success?: boolean;
  message?: string;
}

export interface ApiError extends Error {
  status?: number;
  code?: string;
  response?: any;
}

export interface TokenData {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
  tokenType?: string;
}

export interface RetryConfig {
  attempts: number;
  delay: number;
  shouldRetry: (error: ApiError) => boolean;
}

export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
  retryConfig?: RetryConfig;
}

/**
 * Type for API result promises
 */
export type ApiResult<T> = Promise<T>;

/**
 * Extracts data from an Axios response
 */
export function extractData<T>(response: AxiosResponse<T>): T {
  return response.data;
}

/**
 * Extracts paginated data from an Axios response
 */
export function extractPaginatedData<T>(response: AxiosResponse<{ data: T[] }>): T[] {
  return response.data.data;
}

export interface SSEStreamConfig<T = any> {
  onEvent?: (data: T) => void;
  onError?: (error: Error) => void;
  onComplete?: () => void;
}

export interface SSEStreamController {
  abort: () => void;
  isActive: () => boolean;
}
