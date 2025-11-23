import { useQuery } from '@tanstack/react-query';

import { doppelgangerService } from '../services/doppelganger.service';

export const useGetDoppelgangersPublic = () => {
	return useQuery({
		queryKey: ['doppelgangers-public'],
		queryFn: () => doppelgangerService.getDoppelgangersPublic(),
		staleTime: 5 * 60 * 1000,
		retry: false,
	});
};

export const useGetDoppelgangersPrivate = () => {
	return useQuery({
		queryKey: ['doppelgangers-private'],
		queryFn: () => doppelgangerService.getDoppelgangersPrivate(),
		staleTime: 5 * 60 * 1000,
		retry: false,
	});
};
