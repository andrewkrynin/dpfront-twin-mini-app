'use client';

import { useUserService } from '@dpfront/core';
import { ConnectionStatus } from '@dpfront/core/types';
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Badge,
	Button,
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
	Input,
	Label,
	Separator,
	Textarea,
} from '@dpfront/ui';
import {
	Camera,
	Check,
	Facebook,
	Instagram,
	Loader2,
	Mail,
	MessageCircle,
	Plus,
	Save,
	Twitter,
	Users,
	X,
} from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import { toast } from 'sonner';

import { useUserStore } from '@/hooks';

interface UserDraft {
	fullName: string;
	description: string;
	avatar: string;
	email: string;
}

interface SocialConnection {
	name: string;
	icon: React.ReactNode;
	connected: boolean;
	color: string;
	disabled?: boolean;
}

export default function ProfileSettings() {
	const { user, initUser } = useUserStore((state) => state);

	const [userDraft, setUserDraft] = useState<UserDraft>({
		fullName: user?.fullName || '',
		description: user?.description || '',
		avatar: user?.avatar || '',
		email: user?.email || '',
	});

	const [isLoading, setIsLoading] = useState(false);
	const [hasChanges, setHasChanges] = useState(false);

	const socialConnections: SocialConnection[] = [
		{
			name: 'instagram',
			icon: <Instagram className='w-4 h-4' />,
			connected: user?.isInstagramConnected || false,
			color: 'bg-gradient-to-r from-purple-500 to-pink-500',
			disabled: true,
		},
		{
			name: 'twitter',
			icon: <Twitter className='w-4 h-4' />,
			connected:
				user?.twitterConnectionStatus === ConnectionStatus.CONNECTED ||
				user?.twitterConnectionStatus === ConnectionStatus.PROCESSED ||
				false,
			color: 'bg-blue-500',
		},
		{
			name: 'facebook',
			icon: <Facebook className='w-4 h-4' />,
			connected: user?.isFacebookConnected || false,
			color: 'bg-blue-600',
			disabled: true,
		},
		{
			name: 'telegram',
			icon: <MessageCircle className='w-4 h-4' />,
			connected: user?.isTelegramConnected || false,
			color: 'bg-blue-400',
			disabled: true,
		},
		{
			name: 'discord',
			icon: <Users className='w-4 h-4' />,
			connected: user?.isDiscordConnected || false,
			color: 'bg-indigo-500',
			disabled: true,
		},
		{
			name: 'google',
			icon: <Mail className='w-4 h-4' />,
			connected: user?.isGoogleConnected || false,
			color: 'bg-red-500',
			disabled: true,
		},
	];

	const handleChange = (key: keyof UserDraft, value: string) => {
		setUserDraft((prev) => ({ ...prev, [key]: value }));
		setHasChanges(true);
	};

	const handleAvatarUpload = () => {
		const input = document.createElement('input');
		input.type = 'file';
		input.accept = 'image/*';
		input.onchange = (e) => {
			const file = (e.target as HTMLInputElement).files?.[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = (e) => {
					const result = e.target?.result as string;
					handleChange('avatar', result);
				};
				reader.readAsDataURL(file);
			}
		};
		input.click();
	};

	const { mutateAsync: updateUserProfile, isPending, error } = useUserService(true);

	const handleSave = async () => {
		try {
			const formData = new FormData();
			formData.append('name', userDraft.fullName);
			formData.append('shortDescription', userDraft.description);
			formData.append('profilePic', userDraft.avatar);
			formData.append('email', userDraft.email);
			const response = await updateUserProfile(formData);
			console.log('response', response);
			console.log('status:', response.status);
			console.log('success:', response.success);
			console.log('message:', response.message);

			if (response.success) {
				setHasChanges(false);
				await initUser();
				toast.success(response.message || 'Profile updated successfully');
			} else {
				toast.error(response.message || 'Failed to update profile');
			}
		} catch (error) {
			console.error('Failed to update profile:', error);
			toast.error('Failed to update profile. Please try again.');
		}
	};

	const handleCancel = () => {
		setUserDraft({
			fullName: user?.fullName || '',
			description: user?.description || '',
			avatar: user?.avatar || '',
			email: user?.email || '',
		});
		setHasChanges(false);
	};

	const handleSocialConnect = (socialName: string) => {
		// Implement social connection logic
		console.log(`Connecting to ${socialName}`);
	};

	return (
		<div className='max-w-2xl mx-auto p-6 space-y-6 min-h-0 max-h-[80vh] overflow-y-auto my-8'>
			{/* Basic Info Card */}
			<Card className='min-h-0'>
				<CardHeader>
					<CardTitle className='text-lg'>Basic Information</CardTitle>
					<CardDescription>Update your personal details and profile picture</CardDescription>
				</CardHeader>
				<CardContent className='space-y-6'>
					{/* Avatar Section */}
					<div className='flex flex-col items-center space-y-4'>
						<div className='relative group'>
							<Avatar
								className='w-24 h-24'
								onClick={handleAvatarUpload}
							>
								<AvatarImage
									className='cursor-pointer object-cover object-center'
									src={userDraft.avatar || '/placeholder.svg'}
									alt={userDraft.fullName}
								/>
								<AvatarFallback className='text-lg'>
									{userDraft.fullName
										?.split(' ')
										.map((n) => n[0])
										.join('') || 'U'}
								</AvatarFallback>
							</Avatar>
							<Button
								size='sm'
								variant='secondary'
								className='absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity'
								onClick={handleAvatarUpload}
							>
								<Camera className='w-4 h-4' />
							</Button>
						</div>
						<Button
							variant='outline'
							size='sm'
							onClick={handleAvatarUpload}
						>
							<Plus className='w-4 h-4 mr-2' />
							Change Photo
						</Button>
					</div>

					{/* Form Fields */}
					<div className='grid gap-4'>
						<div className='grid gap-2'>
							<Label htmlFor='fullName'>Full Name</Label>
							<Input
								id='fullName'
								value={userDraft.fullName}
								onChange={(e) => handleChange('fullName', e.target.value)}
								placeholder='Enter your full name'
							/>
						</div>

						<div className='grid gap-2'>
							<Label htmlFor='email'>Email</Label>
							<Input
								disabled
								id='email'
								type='email'
								value={userDraft.email}
								onChange={(e) => handleChange('email', e.target.value)}
								placeholder='Enter your email'
							/>
						</div>

						<div className='grid gap-2'>
							<Label htmlFor='description'>About You</Label>
							<Textarea
								id='description'
								value={userDraft.description}
								onChange={(e) => handleChange('description', e.target.value)}
								placeholder='Tell us about yourself, your interests, and goals...'
								className='min-h-[100px] resize-none'
							/>
							<p className='text-xs text-muted-foreground'>
								This helps us provide a more personalized experience for you.
							</p>
						</div>
					</div>
				</CardContent>
			</Card>

			{/* Social Connections Card */}
			<Card>
				<CardHeader>
					<CardTitle className='text-lg'>Social Connections</CardTitle>
					<CardDescription>Connect your social accounts to enhance your profile</CardDescription>
				</CardHeader>
				<CardContent>
					<div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
						{socialConnections.map((social) => (
							<div
								key={social.name}
								className={`relative group`}
							>
								<Button
									disabled={true}
									variant={social.connected ? 'default' : 'outline'}
									className={`w-full h-16 flex flex-col items-center justify-center space-y-1 ${
										social.connected ? 'bg-primary text-white' : ''
									}`}
									onClick={() => handleSocialConnect(social.name)}
								>
									<div className='flex items-center space-x-2'>{social.icon}</div>
									<span className='text-xs capitalize font-medium'>{social.name}</span>
								</Button>
								{social.connected && (
									<Badge
										variant='secondary'
										className='absolute -top-2 -right-2 w-6 h-6 p-0 flex items-center justify-center'
									>
										<Check className='w-3 h-3 text-green-600' />
									</Badge>
								)}
							</div>
						))}
					</div>
					<p className='text-xs text-muted-foreground mt-4 text-center'>
						Connected accounts help us understand your preferences and provide better recommendations.
					</p>
				</CardContent>
			</Card>

			{/* Action Buttons */}
			{hasChanges && (
				<>
					<Separator />
					<div className='flex justify-end space-x-3'>
						<Button
							variant='outline'
							onClick={handleCancel}
							disabled={isPending}
						>
							<X className='w-4 h-4 mr-2' />
							Cancel
						</Button>
						<Button
							onClick={handleSave}
							disabled={isPending}
						>
							{isPending ? <Loader2 className='w-4 h-4 mr-2 animate-spin' /> : <Save className='w-4 h-4 mr-2' />}
							Save Changes
						</Button>
					</div>
				</>
			)}
		</div>
	);
}
