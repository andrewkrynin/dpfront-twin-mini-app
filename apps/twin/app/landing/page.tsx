'use client';
import { useMediaService } from '@dpfront/core/v2';
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
	Input,
	Skeleton,
} from '@dpfront/ui-system';
import { ChevronDown, LogOut, Monitor } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { WorldIdButton } from '@/components/WorldIdButton';
import { useAuth, useMiniKit, useUserStore, useWorldId } from '@/hooks';
import { useDoppelgangerActions } from '@/stores';
import { socialPlatforms } from '@/utils/social-platforms';
import { AuthModal } from './components/AuthModal';
import { AuthPrivy } from './components/AuthPrivy';
import { Features } from './components/Features';

const USE_PRIVY = true;
const PENDING_SUBMISSION_KEY = 'pendingDoppelgangerSubmission';

type SocialPlatformType = (typeof socialPlatforms)[number];

const saveValuesForLogin = ({ socialPlatform, username }: { socialPlatform: SocialPlatformType; username: string }) => {
	sessionStorage.setItem('socialPlatformId', socialPlatform.id);
	sessionStorage.setItem('username', username);
	sessionStorage.setItem(PENDING_SUBMISSION_KEY, 'true');
};

const clearAllStoredData = () => {
	sessionStorage.removeItem('socialPlatformId');
	sessionStorage.removeItem('username');
	sessionStorage.removeItem(PENDING_SUBMISSION_KEY);
};

export default function page() {
	const router = useRouter();
	const { user } = useUserStore();
	const { getOrCreateUser, isLoadingUser } = useMediaService();
	const { setDoppelgangerResponse, setIsCreating } = useDoppelgangerActions();
	const { isInstalled: isMiniKitInstalled } = useMiniKit();

	const { login, logout } = useAuth();
	const { signIn } = useWorldId();

	const [socialPlatform, setSocialPlatform] = useState<SocialPlatformType>(socialPlatforms[0]);
	const [username, setUsername] = useState('');
	const isSendDisabled = username.trim().length === 0;

	const handleChangeUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
		setUsername(e.target.value);
	};

	if (user) {
		router.push('/dashboard');
	}

	const handleDashboardClick = () => {
		router.push('/dashboard');
	};

	const handleLogout = async () => {
		await logout();
	};

	const loadDraftValues = () => {
		if (sessionStorage.getItem(PENDING_SUBMISSION_KEY) === 'true') return;

		const storedPlatformId = sessionStorage.getItem('socialPlatformId');
		const storedUsername = sessionStorage.getItem('username');

		if (storedPlatformId)
			setSocialPlatform(socialPlatforms.find((p) => p.id === storedPlatformId) || socialPlatforms[0]);

		if (storedUsername) setUsername(storedUsername);
	};

	const handleAutoSubmit = async () => {
		const isPending = sessionStorage.getItem(PENDING_SUBMISSION_KEY);

		if (isPending === 'true' && user) {
			const storedPlatformId = sessionStorage.getItem('socialPlatformId');
			const storedUsername = sessionStorage.getItem('username');

			if (storedPlatformId && storedUsername) {
				handleCreateRequest(storedUsername, storedPlatformId);
			}
		}
	};

	const handleCreateRequest = async (usernameOverride?: string, platformIdOverride?: string) => {
		if (!user) return;

    if (!user.twitterAccountId) {
      toast.info('Connect your X account to create doppelgangers from X profiles.');
      router.push('/dashboard/create');
      return;
    }

		const finalUsername = usernameOverride || username;
		const finalPlatformId = platformIdOverride || socialPlatform.id;

		try {
			setIsCreating(true);
			const response = await getOrCreateUser({
				username: finalUsername,
				platform: finalPlatformId,
			});

			if (response?.user_id) {
				setDoppelgangerResponse(response);
				router.push(`/dashboard/create/${response.user_id}`);
			}
		} catch (error) {
			console.warn(error);
			toast.error('Failed to create doppelganger. Please try again.');
		} finally {
			clearAllStoredData();
			setIsCreating(false);
		}
	};

	const handleLogin = () => {
		saveValuesForLogin({ socialPlatform, username });
		if (isMiniKitInstalled) {
			signIn();
		} else {
			login();
		}
	};

	const handleCreateDoppelganger = async () => {
		if (!user) return handleLogin();
		handleCreateRequest();
	};

	useEffect(() => {
		loadDraftValues();
	}, []);

	useEffect(() => {
		handleAutoSubmit();
	}, [user, router]);

	return (
		<div className='min-h-screen p-4 flex flex-col bg-gradient-to-b from-background via-background/95 to-primary/10'>
			<header className='h-[80px] flex items-center justify-between'>
				<div className='text-sm'>
					<span className='opacity-70'>Creating by </span>
					<span className='text-logo'>Doppelganger.ai</span>
				</div>

				{user ? (
					<div className='flex items-center gap-4'>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button
									size='icon'
									className='p-0 w-12 h-12'
									variant='ghost'
								>
									<Avatar className='w-9 h-9'>
										{user?.avatar ? (
											<AvatarImage src={user.avatar} />
										) : user ? (
											<AvatarFallback className='text-xs md:text-sm'>{user.fullName?.charAt(0)}</AvatarFallback>
										) : (
											<Skeleton className='h-6 w-6 md:h-8 md:w-8 rounded-full' />
										)}
									</Avatar>
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent
								className='w-28'
								align='center'
							>
								<DropdownMenuItem
									className='cursor-pointer'
									onClick={handleDashboardClick}
								>
									<Monitor className='mr-2 h-4 w-4' />
									<span>Dashboard</span>
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem
									className='cursor-pointer'
									onClick={handleLogout}
								>
									<LogOut className='mr-2 h-4 w-4' />
									<span>Log out</span>
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				) : isMiniKitInstalled ? (
					<WorldIdButton />
				) : USE_PRIVY ? (
					<AuthPrivy />
				) : (
					<AuthModal />
				)}
			</header>

			<main className='flex-1 flex flex-col items-center justify-center gap-16'>
				<div className='font-sf-pro text-7xl text-center'>
					Turn any social channel
					<br />
					into <b>AI Agent</b>
				</div>

				<div className='flex gap-4 w-full max-w-3xl h-[56px] relative'>
					<div className='absolute left-[12px] top-1/2 -translate-y-1/2'>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button variant='ghost'>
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
						placeholder='Enter username...'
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

				<Features />
			</main>
		</div>
	);
}
