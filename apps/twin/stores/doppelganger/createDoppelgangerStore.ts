import { create } from 'zustand';
import type { DoppelgangerStore } from './doppelganger-store.types';

const defaultDoppelgangerState = {
	doppelgangerResponse: null,
	isCreating: false,
};

export const useCreateDoppelgangerStore = create<DoppelgangerStore>()((set) => ({
	...defaultDoppelgangerState,

	actions: {
		setDoppelgangerResponse: (response) => {
			set({ doppelgangerResponse: response });
		},

		setIsCreating: (isCreating) => {
			set({ isCreating });
		},

		clearDoppelgangerResponse: () => {
			set({ doppelgangerResponse: null });
		},
	},
}));
