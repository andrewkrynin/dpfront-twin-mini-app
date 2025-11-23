import { useMutation } from '@tanstack/react-query';
import { mediaService } from './media.service';

export const useMediaService = () => {
	const {
		mutateAsync: getOrCreateUser,
		isPending: isLoadingUser,
		error: userError,
	} = useMutation({
		mutationFn: ({ username, platform }: { username: string; platform: string }) =>
			mediaService.normalizedUser({ username, platform }),
	});

	return {
		getOrCreateUser,
		isLoadingUser,
		userError,
	};
};
