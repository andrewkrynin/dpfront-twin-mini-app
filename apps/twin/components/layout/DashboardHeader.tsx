'use client';

import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
	Skeleton,
	useTheme,
} from '@dpfront/ui-system';
import { Divider } from '@mantine/core';
import { CircleCheck, Loader2, LogOut, Moon, Stars, Sun, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ProfileModal } from '@/components/modals';
import { useAuth, useUserStore } from '@/hooks';
import { formatNumber } from '@/utils/format';

export const DashboardHeader = () => {
	const { user, isLoading: isUserLoading } = useUserStore();
	const { logout } = useAuth();
	const router = useRouter();
	const points = user?.points ?? 0;
	const userStore = useUserStore();
	const [isAvatarLoading, setIsAvatarLoading] = useState(false);
	const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

	const { theme, setTheme } = useTheme();

	const handleTaskNavigation = () => {
		router.push('/dashboard/missions');
	};

	const handleOpenProfile = () => {
		setIsProfileModalOpen(true);
	};

	const handleGoToMissions = () => {
		router.push('/dashboard/missions');
	};

	const handleLogout = async () => {
		await logout();
	};

	return (
		<div className='flex w-full items-center justify-end gap-4'>
			<Button
				variant='ghost'
				size='icon'
				onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
				className='h-9 w-9 rounded-full'
			>
				<Sun className='h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
				<Moon className='absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
				<span className='sr-only'>Toggle theme</span>
			</Button>

			<Button
				onClick={handleTaskNavigation}
				variant='outline'
				size='default'
				className='gap-2 border-foreground/20 hover:bg-accent hover:text-accent-foreground rounded-full'
			>
				{isUserLoading || !user ? (
					<Loader2 className='h-4 w-4 animate-spin' />
				) : (
					<>
						<span className='font-medium'>{formatNumber(points)}</span>
						<Stars className='h-5 w-5' />
					</>
				)}
			</Button>

			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant='ghost'
						size='icon'
						className='h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all duration-200 md:h-12 md:w-12'
					>
						<Avatar className='h-8 w-8 transition-transform md:h-10 md:w-10'>
							{userStore.user?.avatar && !isAvatarLoading ? (
								<AvatarImage
									src={userStore.user.avatar}
									alt={userStore.user.fullName || 'User avatar'}
									onLoad={() => setIsAvatarLoading(false)}
									onError={() => setIsAvatarLoading(false)}
									className='transition-opacity hover:opacity-90'
								/>
							) : userStore.user && !isAvatarLoading ? (
								<AvatarFallback className='bg-primary/20 text-primary text-sm font-medium transition-colors md:text-base'>
									{userStore.user.fullName?.charAt(0).toUpperCase()}
								</AvatarFallback>
							) : (
								<Skeleton className='h-full w-full rounded-full' />
							)}
						</Avatar>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					className='w-44'
					align='end'
					sideOffset={8}
				>
					<DropdownMenuItem
						className='cursor-pointer focus:bg-primary/10 focus:text-primary'
						onClick={handleOpenProfile}
					>
						<User className='mr-2 h-4 w-4' />
						<span>Profile</span>
					</DropdownMenuItem>
					<DropdownMenuItem
						className='cursor-pointer focus:bg-primary/10 focus:text-primary'
						onClick={handleGoToMissions}
					>
						<CircleCheck className='mr-2 h-4 w-4' />
						<span>My Missions</span>
					</DropdownMenuItem>
					<Divider />
					<DropdownMenuItem
						className='cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive'
						onClick={handleLogout}
					>
						<LogOut className='mr-2 h-4 w-4' />
						<span>Log out</span>
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<ProfileModal
				isOpen={isProfileModalOpen}
				onClose={() => setIsProfileModalOpen(false)}
				onLogout={handleLogout}
			/>
		</div>
	);
};
