import { Button } from '@dpfront/ui-system';
import { Loader2 } from 'lucide-react';

import { usePrivyAuth } from '@/hooks/usePrivyAuth';

export const AuthPrivy = () => {
	const { login, isAuthenticated, isLoading, ready } = usePrivyAuth();

	const handleLogin = () => {
		login();
	};

	if (isAuthenticated) {
		return null;
	}

	return (
		<Button
			onClick={handleLogin}
			disabled={isLoading || !ready}
			size='lg'
		>
			{!ready ? (
				<Loader2 className='animate-spin' />
			) : isLoading ? (
				<>
					<Loader2 className='animate-spin' />
					<span>Connecting...</span>
				</>
			) : (
				<span>Login</span>
			)}
		</Button>
	);
};
