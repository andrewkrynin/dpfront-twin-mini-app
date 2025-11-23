'use client';

import { Button, Dialog, DialogContent, DialogHeader, DialogTitle } from '@dpfront/ui-system';
import { Sparkles, X } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/hooks';
import { useTwitterAuth } from '@/hooks/useTwitterAuth';
import { formatNumber } from '@/utils/format';

interface ProfileModalProps {
	isOpen: boolean;
	onClose: () => void;
	onLogout: () => void;
}

interface SocialApp {
	id: string;
	name: string;
	icon: React.ReactNode;
	isConnected: boolean;
}

export const ProfileModal = ({ isOpen, onClose, onLogout }: ProfileModalProps) => {
	const { user } = useUserStore();
	const router = useRouter();
	const { connectTwitter, isLoading: isConnecting } = useTwitterAuth();

	const handleEarnPoints = () => {
		router.push('/dashboard/missions');
		onClose();
	};

	const handleManagePayment = () => {
		// TODO: Navigate to payment management
		console.log('Manage payment');
	};

	const handleSocialAppClick = (appId: string, isConnected: boolean) => {
		// if (isConnected) {
		// 	// Already connected, could show disconnect option or info
		// 	return;
		// }

		switch (appId) {
			case 'twitter':
				connectTwitter();
				break;
			case 'instagram':
				// TODO: Implement Instagram connection
				console.log('Connect Instagram');
				break;
			case 'google':
				// TODO: Implement Google connection
				console.log('Connect Google');
				break;
			default:
				break;
		}
	};

	const socialApps: SocialApp[] = [
		{
			id: 'twitter',
			name: 'Twitter',
			icon: (
				<Image
					src='/twitter.svg'
					alt='x'
					width={20}
					height={20}
				/>
			),
			isConnected: !!user?.twitterAccountId,
		},
		{
			id: 'instagram',
			name: 'Instagram',
			icon: (
				<Image
					src='/instagram.svg'
					alt='instagram'
					width={20}
					height={20}
				/>
			),
			isConnected: false,
		},
		{
			id: 'google',
			name: 'Google',
			icon: (
				<Image
					src='/google.svg'
					alt='google'
					width={20}
					height={20}
				/>
			),
			isConnected: false,
		},
	];

	return (
		<Dialog
			open={isOpen}
			onOpenChange={onClose}
		>
			<DialogContent
				className='max-w-[572px] gap-6 rounded-3xl bg-card p-10 font-sans'
				showCloseButton={false}
			>
				{/* Header */}
				<DialogHeader className='flex-row items-center justify-between gap-0 space-y-0'>
					<DialogTitle className='font-sf-pro text-xl font-medium text-foreground'>Profile</DialogTitle>
					<Button
						variant={'ghost'}
						onClick={onClose}
						className='rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2'
					>
						<X className='size-6 text-foreground' />
						<span className='sr-only'>Close</span>
					</Button>
				</DialogHeader>

				{/* Content */}
				<div className='flex flex-col gap-6'>
					{/* Social Media Integration */}
					<div className='flex flex-col gap-4'>
						<div className='flex flex-col gap-2'>
							<h3 className='font-sf-pro text-base font-medium text-foreground'>Select Apps to integrate your AI</h3>
							<p className='font-sf-pro text-sm font-normal text-muted-foreground'>
								Link Gmail, Twitter, Instagram, Telegram etc
							</p>
						</div>
						<div className='flex gap-2'>
							{socialApps.map((app) => (
								<button
									key={app.id}
									type='button'
									onClick={() => handleSocialAppClick(app.id, app.isConnected)}
									disabled={app.id === 'twitter' && isConnecting}
									className={`flex size-14 items-center justify-center rounded border p-4 backdrop-blur-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
										app.isConnected
											? 'border-[#16d757] bg-accent/40 text-foreground'
											: 'border-border bg-accent/40 text-foreground hover:border-primary/50'
									}`}
									title={app.isConnected ? `${app.name} connected` : `Connect ${app.name}`}
								>
									{app.icon}
								</button>
							))}
						</div>
					</div>

					{/* Points Section */}
					<div className='flex items-center justify-between'>
						<div className='flex flex-col gap-2'>
							<div className='flex items-end gap-1'>
								<span className='font-sf-pro text-base font-medium text-foreground'>Points</span>
								<Sparkles className='size-5 text-yellow-400' />
							</div>
							<p className='font-sf-pro text-sm font-normal text-muted-foreground'>
								{formatNumber(user?.points ?? 17)}
							</p>
						</div>
						<Button
							onClick={handleEarnPoints}
							variant='secondary'
							size='default'
							className='h-10 rounded-full bg-accent px-5 py-4 font-sf-pro text-base font-normal text-foreground hover:bg-accent/80'
						>
							Earn points
						</Button>
					</div>

					{/* Payment Section */}
					<div className='flex flex-col gap-8'>
						<div className='flex items-center justify-between'>
							<div className='flex flex-col gap-2'>
								<h3 className='font-sf-pro text-base font-medium text-foreground'>Payment</h3>
								<p className='font-sf-pro text-sm font-normal text-primary'>Need help with billing?</p>
							</div>
							<Button
								onClick={handleManagePayment}
								variant='secondary'
								size='default'
								className='h-10 rounded-full bg-accent px-5 py-4 font-sf-pro text-base font-normal text-foreground hover:bg-accent/80'
							>
								Manage
							</Button>
						</div>

						{/* Name Section */}
						<div className='flex flex-col gap-2'>
							<h3 className='font-sf-pro text-base font-medium text-foreground'>Name</h3>
							<p className='font-sf-pro text-sm font-normal text-muted-foreground'>{user?.fullName ?? '-'}</p>
						</div>
					</div>

					{/* Email Section */}
					<div className='flex flex-col gap-2'>
						<div className='flex items-center gap-1'>
							<h3 className='font-sf-pro text-base font-medium text-foreground'>Email</h3>
						</div>
						<p className='font-sf-pro text-sm font-normal text-muted-foreground'>{user?.email ?? '-'}</p>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};
