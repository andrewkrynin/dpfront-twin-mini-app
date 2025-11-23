'use client';

import { useDoppelgangersService } from '@dpfront/core/v2';
import { Avatar, AvatarFallback, AvatarImage, Button, Input, Label, Textarea } from '@dpfront/ui-system/components';
import { Slider } from '@mantine/core';
import { ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type ChangeEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Spinner } from '@/components/common/Spinner';
import { useUserStore } from '@/hooks';
import { useClearDoppelgangerResponse, useCreateDoppelgangerStore } from '@/stores/doppelganger';
import { NftMintSection } from '@/components/NftMintSection';

interface CreateDoppelgangerPageProps {
	params: Promise<{ id: number }>;
}

const POST_LEVELS = [
	{ value: 50, label: '50' },
	{ value: 100, label: '100' },
	{ value: 250, label: '250' },
	{ value: 500, label: '500' },
	{ value: 750, label: '750' },
	{ value: 1000, label: 'All' },
];

const MIN = 50;
const MAX = 1000;

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp'];

export default function CreateDoppelgangerPage({ params }: CreateDoppelgangerPageProps) {
	const router = useRouter();
	const user = useUserStore((state) => state.user);
	const { doppelgangerResponse } = useCreateDoppelgangerStore((state) => state);
	const clearDoppelgangerResponse = useClearDoppelgangerResponse();

	const { createDoppelganger, setDoppelgangerSource, isCreating, isSettingSource } = useDoppelgangersService();

	const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [avatarUrl, setAvatarUrl] = useState('');
	const [avatarFile, setAvatarFile] = useState<File | null>(null);
	const [postCount, setPostCount] = useState<number>(500);

	useEffect(() => {
		if (doppelgangerResponse) {
			setName(doppelgangerResponse.name || '');
			setDescription(doppelgangerResponse.description || '');
			setAvatarUrl(doppelgangerResponse.profile_image_url || '');
		}
	}, [doppelgangerResponse]);

	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleImageUpload = useCallback(() => {
		fileInputRef.current?.click();
	}, []);

	const handleFileChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];

		if (!file) {
			return;
		}

		if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
			console.error('Invalid file type. Please upload PNG, JPG, GIF, or WebP.');
			return;
		}

		if (file.size > MAX_FILE_SIZE) {
			console.error('File size exceeds 5MB limit.');
			return;
		}

		setAvatarFile(file);

		const objectUrl = URL.createObjectURL(file);
		setAvatarUrl(objectUrl);

		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
	}, []);

	const handleCreateDoppelganger = async () => {
		if (!user || !doppelgangerResponse) return;

		try {
			const createResponse = await createDoppelganger({
				ownerServiceUserId: user.id,
				doppelgangerProperties: {
					name: name || doppelgangerResponse.name,
					description,
					avatarImageUrl: avatarUrl || doppelgangerResponse.profile_image_url,
					isPublic: false,
				},
			});

			if (createResponse?.id) {
				await setDoppelgangerSource({
					doppelgangerId: createResponse.id,
					sourceParams: {
						platform: 'x',
						username: doppelgangerResponse.username,
						num_recent_posts: postCount,
					},
				});

				clearDoppelgangerResponse();
				router.push('/dashboard/my-doppelgangers');
			}
		} catch (error) {
			console.error('Failed to create doppelganger:', error);
		} finally {
		}
	};

	const isLoading = isCreating || isSettingSource;

	if (isLoading) {
		return <Spinner text='We are creating your doppelganger, please wait...' />;
	}

	return (
		<div className='min-h-screen bg-background p-6'>
			<div className='mx-auto max-w-2xl space-y-6 grid gap-1'>
				<div className='flex items-center gap-2'>
					<Link href='/dashboard/create'>
						<Button
							variant='ghost'
							size='sm'
							className='p-2 hover:bg-accent/50 transition-all duration-200 group'
						>
							<ArrowLeft className='size-5' />
						</Button>
					</Link>
					<h1 className='font-sans text-2xl font-normal text-foreground'>Create Doppelganger</h1>
				</div>

				<div className='flex items-center gap-4'>
					<Avatar className='size-16'>
						<AvatarImage
							src={avatarUrl}
							alt={name}
						/>
						<AvatarFallback className='bg-muted text-lg'>{name.charAt(0).toUpperCase()}</AvatarFallback>
					</Avatar>
					<input
						ref={fileInputRef}
						type='file'
						accept='image/png,image/jpeg,image/jpg,image/gif,image/webp'
						onChange={handleFileChange}
						className='hidden'
						aria-label='Upload avatar image'
					/>
					<Button
						variant='secondary'
						size='sm'
						onClick={handleImageUpload}
						className='rounded-full bg-accent text-foreground hover:bg-accent/80'
					>
						Upload Image
					</Button>
				</div>

				<div className='space-y-2'>
					<Input
						value={name}
						onChange={(e) => setName(e.target.value)}
						placeholder={'Enter name'}
						className='h-10 rounded-lg border-primary/30 bg-card focus-visible:border-primary'
					/>
				</div>

				<div className='space-y-2'>
					<Textarea
						value={description}
						placeholder='Enter description'
						onChange={(e) => setDescription(e.target.value)}
						className='min-h-16 rounded-lg border-primary/30 bg-card focus-visible:border-primary'
					/>
				</div>

				<div className='space-y-4'>
					<Label className='text-sm font-normal text-foreground'>Data sources:</Label>
					<div className='flex items-center gap-4'>
						<div className='inline-flex h-8 items-center gap-2 rounded-full bg-green-200 px-3'>
							<Image
								src='/twitter.svg'
								alt='Twitter'
								width={12}
								height={12}
								className='size-4'
							/>
							<span className='text-xs text-muted-foreground'>@{doppelgangerResponse?.username || ''}</span>
						</div>
					</div>
				</div>

				<div>
					<Slider
						value={postCount}
						onChange={setPostCount}
						min={MIN}
						max={MAX}
						step={1}
						marks={POST_LEVELS}
					/>
				</div>
        
        <NftMintSection
					postsCount={1500}
					mintPrice={20000}
					className='mt-16'
				/>

				<div className='flex justify-center mt-8'>
					<Button
						onClick={handleCreateDoppelganger}
						size='lg'
						className='relative px-8 py-3 h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200 group'
						disabled={isLoading || !name.trim()}
					>
						{isLoading ? (
							<div className='flex items-center justify-center gap-2'>
								<Loader2 className='size-4 animate-spin text-primary-foreground' /> Creating...
							</div>
						) : (
							<>
								<span className='mr-3'>Create</span>
								<span className='flex items-center gap-1 font-bold text-primary-foreground/90'>
									<Sparkles className='size-4 group-hover:rotate-12 transition-transform duration-200 fill-current' />
									{new Intl.NumberFormat().format(postCount * 10)}
								</span>
							</>
						)}
					</Button>
				</div>
			</div>
		</div>
	);
}
