import type { UserStore } from './user-store.types';

export const userSelector = (state: UserStore) => state.user;
