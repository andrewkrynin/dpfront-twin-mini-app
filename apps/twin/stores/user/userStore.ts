import { apiClient } from '@dpfront/core/api';

import { type User, userService } from '@dpfront/core/v2';

import Cookie from 'js-cookie';
import { create } from 'zustand';
import type { UserStore } from './user-store.types';

const defaultUserState = {
	isLoading: false,
	user: null,
};

export const useUserStore = create<UserStore>()((set) => ({
	...defaultUserState,

	actions: {
		setUser: (user: User | null) => {
			set({ user });
		},

		initializeUser: async () => {
			const token = Cookie.get('accessToken');

			if (!token) {
				set({ user: null, isLoading: false });
				return;
			}

			set({ isLoading: true });

			try {
				apiClient.setAuthToken(token);
				const user = await userService.getUserMe();

				set({ user, isLoading: false });
			} catch (error) {
				console.error('Failed to initialize user:', error);
				Cookie.remove('accessToken');
				apiClient.clearAuthToken();
				set({ user: null, isLoading: false });
			}
		},
	},
}));
