import type { User } from '@dpfront/core/v2';

export interface UserState {
	user: User | null;
	isLoading: boolean;
}

export interface UserActions {
	setUser: (user: User | null) => void;
	initializeUser: () => Promise<void> | void;
}

export interface UserStore extends UserState {
	actions: UserActions;
}
