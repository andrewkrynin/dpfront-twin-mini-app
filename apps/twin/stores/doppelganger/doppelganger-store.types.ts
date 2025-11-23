import type { GetOrCreateNormalizedUserResponse } from '@dpfront/core/v2';

export interface DoppelgangerStoreState {
	doppelgangerResponse: GetOrCreateNormalizedUserResponse | null;
	isCreating: boolean;
}

export interface DoppelgangerStoreActions {
	setDoppelgangerResponse: (response: GetOrCreateNormalizedUserResponse | null) => void;
	setIsCreating: (isCreating: boolean) => void;
	clearDoppelgangerResponse: () => void;
}

export interface DoppelgangerStore extends DoppelgangerStoreState {
	actions: DoppelgangerStoreActions;
}
