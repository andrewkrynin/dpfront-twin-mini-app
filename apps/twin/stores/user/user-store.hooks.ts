import { userSelector } from './user-store.selectors';
import type { UserStore } from './user-store.types';
import { useUserStore } from './userStore';

export const useUser = (): UserStore['user'] => useUserStore(userSelector);
