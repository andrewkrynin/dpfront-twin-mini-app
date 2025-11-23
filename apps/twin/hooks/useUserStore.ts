import { userService } from '@dpfront/core';
import { apiClient } from '@dpfront/core/api';
import type { User } from '@dpfront/core/v2';

import { wagmiConfig } from '@dpfront/core/web3';
import Cookie from 'js-cookie';

import { disconnect } from 'wagmi/actions';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
	user: User | null;
	isLoading: boolean;

	setUser: (user: User | null) => void;
	initUser: () => Promise<void>;
	logout: () => Promise<void>;
}

export const useUserStore = create<UserState>()(
	persist(
		(set, get) => ({
			user: null,
			isLoading: false,

			setUser: (user) => {
				set({ user });

				if (user) {
					const token = Cookie.get('accessToken');
					if (token) {
						apiClient.setAuthToken(token);
					}
				}
			},

			initUser: async () => {
				const token = Cookie.get('accessToken');

				if (!token) {
					set({ isLoading: false });
					return;
				}

				set({ isLoading: true });

				try {
					apiClient.setAuthToken(token);

					const userData = await userService.getUserMe();
					set({ user: userData, isLoading: false });
				} catch (error) {
					console.error('Failed to initialize user:', error);
					Cookie.remove('accessToken');
					apiClient.clearAuthToken();
					set({ user: null, isLoading: false });
				}
			},

			logout: async () => {
				Cookie.remove('accessToken');
				Cookie.remove('refreshToken');
				Cookie.remove('token');
				localStorage.clear();

				document.cookie.split(';').forEach((cookie) => {
					document.cookie = cookie.replace(/^ +/, '').replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`);
				});

				try {
					await disconnect(wagmiConfig);
				} catch (error) {
					console.error('Error disconnecting wallet:', error);
				}

				apiClient.clearAuthToken();
				set({ user: null });
			},
		}),
		{
			name: 'user-storage',
			partialize: (state) => ({ user: state.user }),
		},
	),
);
