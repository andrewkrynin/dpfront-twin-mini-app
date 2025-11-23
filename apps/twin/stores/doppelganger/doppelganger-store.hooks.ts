import { useCreateDoppelgangerStore } from './createDoppelgangerStore';

export const useDoppelgangerResponse = () => useCreateDoppelgangerStore((state) => state.doppelgangerResponse);

export const useIsCreatingDoppelganger = () => useCreateDoppelgangerStore((state) => state.isCreating);

export const useDoppelgangerActions = () => useCreateDoppelgangerStore((state) => state.actions);

export const useClearDoppelgangerResponse = () => {
	const clearDoppelgangerResponse = useCreateDoppelgangerStore((state) => state.actions.clearDoppelgangerResponse);
	return clearDoppelgangerResponse;
};
