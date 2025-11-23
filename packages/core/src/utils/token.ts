import Cookies from 'js-cookie';

/**
 * Token storage key in cookies
 */
const TOKEN_KEY = 'accessToken';

/**
 * Cookie options for token storage
 */
const COOKIE_OPTIONS = {
  expires: 7, // 7 days
  path: '/',
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
};
  
/**
 * Utility functions for managing authentication tokens
 */
export const tokenUtils = {
  /**
   * Get the current authentication token
   * @returns The access token or null if not available
   */
  getToken(): string | null {
    if (typeof window === 'undefined') {
      return null;
    }

    try {
      return Cookies.get(TOKEN_KEY) || null;
    } catch (error) {
      console.error('Error getting token', error);
      return null;
    }
  },

  /**
   * Set the authentication token
   * @param token The access token to store
   */
  setToken(token: string): void {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      Cookies.set(TOKEN_KEY, token, COOKIE_OPTIONS);
    } catch (error) {
      console.error('Error setting token', error);
    }
  },

  /**
   * Clear the authentication token
   */
  clearToken(): void {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      Cookies.remove(TOKEN_KEY, { path: '/' });
    } catch (error) {
      console.error('Error clearing token', error);
    }
  },
};
