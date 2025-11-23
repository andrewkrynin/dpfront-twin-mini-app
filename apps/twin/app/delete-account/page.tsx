'use client';

import { useUserService } from '@dpfront/core';
import { Button, Input } from '@dpfront/ui-system';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Spinner } from '@/components/common/Spinner';
import { useAuth } from '@/hooks';
import { usePrivyAuth } from '@/hooks/usePrivyAuth';

const DeleteAccountPage = () => {
	const router = useRouter();
	const { login, isPrivyAuthenticated, ready } = usePrivyAuth({ redirectAfterLogin: false });

	const hasTriggeredLogin = useRef(false);

	const { deleteUserAccount, isDeleting } = useUserService();
	const { logout } = useAuth();
	const [confirmText, setConfirmText] = useState('');
	const inputId = useId();

	const isValidConfirmation = confirmText.toLowerCase() === 'delete' || confirmText.toLowerCase() === 'remove';

	const handleLogin = () => {
		login();
	};

	const handleDelete = async () => {
		if (!isValidConfirmation) {
			toast.error('Please type "delete" or "remove" to confirm');
			return;
		}

		try {
			await deleteUserAccount();
			toast.success('Your account has been deleted successfully');

			setTimeout(async () => {
				await logout();
			}, 1500);
		} catch (error) {
			console.error('Failed to delete account:', error);
			toast.error('Failed to delete account. Please try again or contact support.');
		}
	};

	useEffect(() => {
		if (ready && !isPrivyAuthenticated && !hasTriggeredLogin.current) {
			hasTriggeredLogin.current = true;
			login();
		}
	}, [ready, isPrivyAuthenticated, login]);

	if (!ready) {
		return <Spinner text='Loading login form...' />;
	}

	if (!isPrivyAuthenticated) {
		return (
			<div className='min-h-screen flex items-center justify-center'>
				<div className='container mx-auto px-4 py-8 md:py-12 max-w-2xl text-center'>
					<p>Before you can delete your account, you need to log in.</p>

					<Button
						onClick={handleLogin}
						size='lg'
						className='mt-4 rounded-full'
					>
						Log In
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-background'>
			<div className='container mx-auto px-4 py-8 md:py-12 max-w-2xl'>
				<h1 className='text-2xl md:text-3xl font-bold mb-8 text-foreground'>Delete Account</h1>

				<div className='space-y-6 text-muted-foreground'>
					<div className='bg-card rounded-lg p-6 border border-destructive/20'>
						<div className='mb-6'>
							<h2 className='text-xl font-semibold text-foreground mb-4'>Warning: This action is permanent</h2>
						</div>

						<div className='space-y-4'>
							<div>
								<label
									htmlFor={inputId}
									className='block text-sm font-medium text-foreground mb-2'
								>
									Type <span className='font-bold text-destructive'>"delete"</span> or{' '}
									<span className='font-bold text-destructive'>"remove"</span> to confirm
								</label>

								<Input
									id={inputId}
									type='text'
									value={confirmText}
									onChange={(e) => setConfirmText(e.target.value)}
									placeholder='Type here...'
									className='border-border text-foreground placeholder:text-muted-foreground'
									disabled={isDeleting}
								/>
							</div>

							<div className='flex gap-4'>
								<Button
									onClick={handleDelete}
									disabled={!isValidConfirmation || isDeleting}
									variant='destructive'
								>
									{isDeleting ? 'Deleting Account...' : 'Delete My Account'}
								</Button>

								<Button
									onClick={() => router.push('/dashboard')}
									variant='outline'
									disabled={isDeleting}
								>
									Cancel
								</Button>
							</div>
						</div>
					</div>

					<div className='bg-card rounded-lg p-6 border border-border'>
						<h3 className='text-lg font-semibold text-foreground mb-3'>Alternative: Contact Support</h3>
						<p className='mb-4'>
							If you're experiencing issues or have concerns, our support team is here to help. You can reach us at:
						</p>
						<a
							href='mailto:support@doppelgangers.ai'
							className='text-primary hover:underline font-medium'
						>
							support@doppelgangers.ai
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DeleteAccountPage;
