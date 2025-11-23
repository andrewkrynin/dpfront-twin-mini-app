'use client';

import {
	Button,
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@dpfront/ui-system';
import Image from 'next/image';
import { useTwitterAuth } from '@/hooks/useTwitterAuth';

interface TwitterConnectionModalProps {
	isOpen: boolean;
	onClose: () => void;
}

export const TwitterConnectionModal = ({ isOpen, onClose }: TwitterConnectionModalProps) => {
	const { connectTwitter, isLoading } = useTwitterAuth();

	const handleConnect = () => {
		connectTwitter();
		// Close modal after initiating connection (user will leave the page)
		onClose();
	};

	return (
		<Dialog
			open={isOpen}
			onOpenChange={onClose}
		>
			<DialogContent className='max-w-md gap-6 rounded-2xl bg-card p-6 sm:p-8'>
				<DialogHeader className='space-y-3'>
					<div className='mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10'>
						<Image
							src='/twitter.svg'
							alt='Twitter'
							width={32}
							height={32}
						/>
					</div>
					<DialogTitle className='text-center font-sf-pro text-xl font-semibold text-foreground'>
						Connect Your X Account
					</DialogTitle>
					<DialogDescription className='text-center font-sf-text text-sm text-muted-foreground'>
						To create doppelgangers from X profiles, you need to connect your X account first. This allows us to
						access public profile information.
					</DialogDescription>
				</DialogHeader>

				<DialogFooter className='flex-col gap-3 sm:flex-col'>
					<Button
						onClick={handleConnect}
						disabled={isLoading}
						className='w-full rounded-full bg-primary font-sf-pro text-base font-medium text-primary-foreground hover:bg-primary/90'
						size='lg'
					>
						{isLoading ? 'Connecting...' : 'Connect X Account'}
					</Button>
					<Button
						onClick={onClose}
						variant='ghost'
						className='w-full rounded-full font-sf-pro text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground'
						size='lg'
					>
						Cancel
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};