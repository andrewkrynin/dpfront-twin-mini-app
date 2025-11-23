import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { doppelgangerService } from './doppelgagners.service';
import type {
	CreateDoppelgangerAnswer,
	CreateDoppelgangerParams,
	Doppelganger,
	DoppelgangerProperties,
	SetDoppelgangerSourceParams,
} from './doppelganger.types';

interface UseDoppelgangersServiceOptions {
	doppelgangerId?: number;
	enabled?: boolean;
}

const DOPPELGANGERS_QUERY_KEY = 'doppelgangers';

export const useDoppelgangersService = (options?: UseDoppelgangersServiceOptions) => {
	const queryClient = useQueryClient();
	const { doppelgangerId, enabled = true } = options || {};

	const {
		data: doppelganger,
		isLoading: isLoadingDoppelganger,
		error: doppelgangerError,
		refetch: refetchDoppelganger,
	} = useQuery({
		queryKey: [DOPPELGANGERS_QUERY_KEY, doppelgangerId],
		queryFn: () => doppelgangerService.getDoppelgangerById(doppelgangerId as number),
		enabled: enabled && !!doppelgangerId,
	});

	const {
		mutateAsync: createDoppelganger,
		isPending: isCreating,
		error: createError,
	} = useMutation<CreateDoppelgangerAnswer, Error, CreateDoppelgangerParams, unknown>({
		mutationFn: (params: CreateDoppelgangerParams) => doppelgangerService.createDoppelganger(params),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [DOPPELGANGERS_QUERY_KEY] });
		},
	});

	const {
		mutateAsync: updateDoppelganger,
		isPending: isUpdating,
		error: updateError,
	} = useMutation<Doppelganger, Error, { doppelgangerId: number; updates: DoppelgangerProperties }, unknown>({
		mutationFn: ({ doppelgangerId, updates }) => doppelgangerService.updateDoppelgangerById(doppelgangerId, updates),
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: [DOPPELGANGERS_QUERY_KEY, variables.doppelgangerId] });
			queryClient.invalidateQueries({ queryKey: [DOPPELGANGERS_QUERY_KEY] });
		},
	});

	const {
		mutateAsync: deleteDoppelganger,
		isPending: isDeleting,
		error: deleteError,
	} = useMutation<void, Error, number, unknown>({
		mutationFn: (doppelgangerId: number) => doppelgangerService.deleteDoppelgangerById(doppelgangerId),
		onSuccess: (_, doppelgangerId) => {
			queryClient.removeQueries({ queryKey: [DOPPELGANGERS_QUERY_KEY, doppelgangerId] });
			queryClient.invalidateQueries({ queryKey: [DOPPELGANGERS_QUERY_KEY] });
		},
	});

	const {
		mutateAsync: setDoppelgangerSource,
		isPending: isSettingSource,
		error: setSourceError,
	} = useMutation<void, Error, { doppelgangerId: number; sourceParams: SetDoppelgangerSourceParams }, unknown>({
		mutationFn: ({ doppelgangerId, sourceParams }) =>
			doppelgangerService.setDoppelgangerSource(doppelgangerId, sourceParams),
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: [DOPPELGANGERS_QUERY_KEY, variables.doppelgangerId] });
		},
	});

	return {
		// Get
		doppelganger,
		isLoadingDoppelganger,
		doppelgangerError,
		refetchDoppelganger,

		// Create
		createDoppelganger,
		isCreating,
		createError,

		// Update
		updateDoppelganger,
		isUpdating,
		updateError,

		// Delete
		deleteDoppelganger,
		isDeleting,
		deleteError,

		// Set Source
		setDoppelgangerSource,
		isSettingSource,
		setSourceError,
	};
};
