import axios from 'axios';
import { tokenUtils } from '../../utils/token';

/**
 * Create a default axios instance for server API calls
 */
export const apiInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL_SERVER || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

/**
 * Create a default axios instance for internal API calls
 */
export const internalInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL_WEB || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Initialize auth token if available
 */
const token = tokenUtils.getToken();
if (token) {
  apiInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

/**
 * Create a new axios instance with custom configuration
 * @param baseURL Base URL for the API
 * @param config Additional configuration options
 */
export function createApiInstance(baseURL: string, config: {
  timeout?: number;
  headers?: Record<string, string>;
  withCredentials?: boolean;
} = {}) {
  return axios.create({
    baseURL,
    timeout: config.timeout || 10000,
    headers: {
      'Content-Type': 'application/json',
      ...config.headers,
    },
    withCredentials: config.withCredentials,
  });
}
