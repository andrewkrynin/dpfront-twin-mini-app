import type { DoppelgangerStore } from './doppelganger-store.types';

export const selectDoppelgangerResponse = (state: DoppelgangerStore) =>
	state.doppelgangerResponse;

export const selectIsCreating = (state: DoppelgangerStore) => state.isCreating;

export const selectDoppelgangerUserId = (state: DoppelgangerStore) =>
	state.doppelgangerResponse?.user_id;

export const selectDoppelgangerUsername = (state: DoppelgangerStore) =>
	state.doppelgangerResponse?.username;
