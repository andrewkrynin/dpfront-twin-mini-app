import { useMutation } from '@tanstack/react-query';
import { userService } from './user.service';

export const useUserService = (returnFullResponse?: boolean) => {
	const { mutateAsync, isPending, error } = useMutation({
		mutationFn: (formData: FormData) => userService.updateUserProfile(formData, returnFullResponse),
	});

	const {
		mutateAsync: fetchUserMe,
		isPending: isFetchingUserMe,
		error: fetchUserMeError,
	} = useMutation({
		mutationFn: () => userService.getUserMe(),
	});

	const {
		mutateAsync: deleteUserAccount,
		isPending: isDeleting,
		error: deleteError,
	} = useMutation({
		mutationFn: () => userService.deleteUserAccount(),
	});

	return {
		mutateAsync,
		isPending,
		error,
		fetchUserMe,
		isFetchingUserMe,
		fetchUserMeError,
		deleteUserAccount,
		isDeleting,
		deleteError,
	};
};
