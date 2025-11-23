'use client';

import { useMediaService } from '@dpfront/core/v2';
import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
	Input,
} from '@dpfront/ui-system/components';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { TwitterConnectionModal } from '@/components/modals/TwitterConnectionModal';
import { useUserStore } from '@/hooks';
import { useDoppelgangerActions } from '@/stores/doppelganger';
import { socialPlatforms } from '@/utils/social-platforms';

export default function page() {
	const user = useUserStore((state) => state.user);
	const { getOrCreateUser, isLoadingUser } = useMediaService();
	const { setDoppelgangerResponse, setIsCreating } = useDoppelgangerActions();
	const router = useRouter();

	const [socialPlatform, setSocialPlatform] = useState<(typeof socialPlatforms)[number]>(socialPlatforms[0]);
	const [username, setUsername] = useState('');
	const [showTwitterModal, setShowTwitterModal] = useState(false);
	const isSendDisabled = username.trim().length === 0;

	const handleChangeUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
		setUsername(e.target.value);
	};

	const handleCreateDoppelganger = async () => {
		if (!user) return;

		if (!user.twitterAccountId) {
			setShowTwitterModal(true);
			return;
		}

		try {
			setIsCreating(true);
			const response = await getOrCreateUser({
				username,
				platform: socialPlatform.id,
			});

			if (response?.user_id) {
				setDoppelgangerResponse(response);
				router.push(`/dashboard/create/${response.user_id}`);
			}
		} catch (error) {
			console.warn(error);
			toast.error('Failed to create doppelganger. Please try again.');
		} finally {
			setIsCreating(false);
		}
	};

	useEffect(() => {
		if (user && !user.twitterAccountId) {
			setShowTwitterModal(true);
		}
	}, [user]);

	return (
		<div className='p-4 flex flex-col h-full'>
			{/* Twitter Connection Modal */}
			<TwitterConnectionModal
				isOpen={showTwitterModal}
				onClose={() => setShowTwitterModal(false)}
			/>

			{/* Main Content */}
			<main className='flex-1 flex flex-col items-center justify-center gap-8 md:gap-12'>
				{/* Title Section */}
				<div className='text-center space-y-4 max-w-4xl'>
					<h1 className='text-4xl md:text-6xl lg:text-7xl font-bold leading-tight'>Clone anyone</h1>
					<h2 className='text-3xl md:text-5xl lg:text-6xl font-light leading-tight'>Talk to their AI</h2>
					<p className='text-lg md:text-xl text-orange-500 mt-6 font-medium'>
						Turn any public profile
						<br />
						into a conversational AI twin
					</p>
				</div>

				{/* Input Form */}
				<div className='flex gap-4 w-full max-w-3xl h-[56px] relative'>
					<div className='absolute left-[12px] top-1/2 -translate-y-1/2'>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button
									variant='ghost'
									className='rounded-full'
								>
									<Image
										src={`/${socialPlatform.img}`}
										alt={socialPlatform.label}
										width={20}
										height={20}
									/>
									<ChevronDown className='w-10 h-10' />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent>
								{socialPlatforms.map((platform) => (
									<DropdownMenuItem
										key={platform.id}
										disabled={platform.disabled}
										onSelect={() => setSocialPlatform(platform)}
									>
										<div className='flex items-center gap-2'>
											<Image
												src={`/${platform.img}`}
												alt={platform.label}
												width={20}
												height={20}
											/>
											<span>{platform.label}</span>
										</div>
									</DropdownMenuItem>
								))}
							</DropdownMenuContent>
						</DropdownMenu>
					</div>

					<Input
						value={username}
						onChange={handleChangeUsername}
						className='max-w-3xl w-full rounded-full h-[56px] pl-[100px] pr-[120px]'
						placeholder='Enter X username'
					/>

					<Button
						variant='default'
						size='sm'
						className='absolute right-[12px] top-1/2 -translate-y-1/2 h-[40px] rounded-full'
						disabled={isSendDisabled || isLoadingUser}
						onClick={handleCreateDoppelganger}
					>
						{isLoadingUser ? 'Creating...' : 'Create'}
					</Button>
				</div>

				{/* Description */}
				<p className='text-center max-w-2xl text-lg'>
					Enter a public username to
					<br />
					instantly chat with their AI Doppelganger.
				</p>
			</main>
		</div>
	);
}
