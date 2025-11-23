import { useAuth as useAuthInternal } from '@dpfront/core/v2';
import { usePrivy } from '@privy-io/react-auth';
import { useQuery } from '@tanstack/react-query';
import Cookie from 'js-cookie';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useUserStore } from './useUserStore';

export const useAuth = () => {
	const {
		login: privyLogin,
		logout: privyLogout,
		ready,
		authenticated: privyAuthenticated,
		getAccessToken,
	} = usePrivy();

	const { authData, verifyToken, revokeSession } = useAuthInternal();
	const router = useRouter();
	const userStore = useUserStore();

	const login = () => {
		privyLogin();
	};

	const handleRevokeSession = async () => {
		try {
			if (authData?.sessionId) {
				await revokeSession(authData.sessionId);
			}
		} catch (error) {
			console.error('Session revocation failed:', error);
		}
	};

	const logout = async () => {
		try {
			await handleRevokeSession();
		} catch (error) {
			console.error('Session revocation failed:', error);
		}

		try {
			await privyLogout();
			console.log('Privy logout successful');
		} catch (error) {
			console.error('Privy logout failed:', error);
		}

		// Clear all local data
		Cookie.remove('accessToken');
		Cookie.remove('refreshToken');
		Cookie.remove('token');
		localStorage.clear();

		document.cookie.split(';').forEach((cookie) => {
			document.cookie = cookie.replace(/^ +/, '').replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`);
		});

		userStore.setUser(null);
		toast.success('Disconnected successfully');
		router.push('/');
	};

	const { data: tokenVerified } = useQuery({
		queryKey: ['privy-token-verification', privyAuthenticated],
		queryFn: async () => {
			const token = await getAccessToken();

			if (!token) {
				toast.error('Failed to retrieve access token');
				return null;
			}

			await verifyToken(token);

			return true;
		},
		enabled: privyAuthenticated && ready,
		staleTime: Infinity,
		retry: false,
	});

	return {
		login,
		logout,
		isVerifying: tokenVerified === undefined,
	};
};
