import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getErrorMessage } from '../types';
import { authService } from './auth.service';

const TOKEN_KEY = 'authData';

export const useAuth = () => {
	const queryClient = useQueryClient();

	const {
		data: authData,
		isLoading,
		error,
	} = useQuery({
		queryKey: ['auth'],
		queryFn: () => {
			const stored = localStorage.getItem(TOKEN_KEY);
			return stored ? JSON.parse(stored) : null;
		},
		staleTime: 0,
	});

	const verifyTokenMutation = useMutation({
		mutationFn: async (privyToken: string) => {
			const result = await authService.verifyPrivyToken(privyToken);
			localStorage.setItem(TOKEN_KEY, JSON.stringify(result));
			return result;
		},
		onSuccess: (data) => {
			queryClient.setQueryData(['auth'], data);
			queryClient.invalidateQueries({ queryKey: ['user'] });
		},
		onError: (error: Error) => {
			toast.error(getErrorMessage(error) || 'Authentication failed');
		},
	});

	const revokeSessionMutation = useMutation({
		mutationFn: async (sessionId: string) => {
			const result = await authService.revokeSession(sessionId);
			localStorage.removeItem(TOKEN_KEY);
			return result;
		},
		onSuccess: () => {
			queryClient.setQueryData(['auth'], null);
			queryClient.invalidateQueries({ queryKey: ['user'] });
		},
		onError: (error: Error) => {
			toast.error(getErrorMessage(error) || 'Logout failed');
		},
	});

	return {
		isAuthenticated: !!authData,
		isLoading,
		authData,
		error,

		verifyToken: (privyToken: string) => verifyTokenMutation.mutateAsync(privyToken),
		revokeSession: (sessionId: string) => revokeSessionMutation.mutateAsync(sessionId),
	};
};
