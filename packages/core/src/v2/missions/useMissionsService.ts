import { useQuery } from '@tanstack/react-query';
import { missionsService } from './missions.service';

export const MISSIONS_QUERY_KEY = ['missions'];

export const useMissionsService = () => {
	const {
		data: missionsData,
		isLoading: isLoadingMissions,
		error: missionsError,
		refetch: refetchMissions,
	} = useQuery({
		queryKey: MISSIONS_QUERY_KEY,
		queryFn: () => missionsService.getMissions(),
	});

	return {
		// Missions data
		missions: missionsData,
		isLoadingMissions,
		missionsError,
		refetchMissions,
	};
};
