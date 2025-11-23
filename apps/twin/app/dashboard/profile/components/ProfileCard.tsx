import { Avatar, AvatarFallback, AvatarImage, Button, CardContent, Separator } from '@dpfront/ui-system/components';
import { GitMerge, MessageCircle, Share2, User } from 'lucide-react';
import Image from 'next/image';

interface ProfileCardProps {
	name: string;
	avatarUrl?: string;
	createdDate: string;
	createdBy: string;
	twitterPosts: number;
	instagramPosts: number;
	onChatClick?: () => void;
	onMergeClick?: () => void;
	onLikeClick?: () => void;
	onShareClick?: () => void;
	onMoreClick?: () => void;
}

export function ProfileCard({
	name,
	avatarUrl,
	createdDate,
	createdBy,
	twitterPosts,
	instagramPosts,
	onChatClick,
	onMergeClick,
	onLikeClick,
	onShareClick,
	onMoreClick,
}: ProfileCardProps) {
	return (
		<CardContent className='space-y-6'>
			{/* Avatar */}
			<div className='flex justify-center'>
				<Avatar className='size-24'>
					<AvatarImage
						src={avatarUrl}
						alt={name}
					/>
					<AvatarFallback>
						<User className='size-12' />
					</AvatarFallback>
				</Avatar>
			</div>

			{/* Name and Info */}
			<div className='space-y-1 text-center'>
				<h1 className='text-xl font-semibold'>{name}</h1>
				<div className='flex items-center justify-center gap-2 text-sm text-muted-foreground'>
					<span>{createdDate}</span>
					<span>created by {createdBy}</span>
				</div>
			</div>

			{/* Action Buttons */}
			<div className='flex gap-3'>
				<Button
					onClick={onChatClick}
					className='flex-1 rounded-full'
				>
					<MessageCircle />
					Chat
				</Button>
				<Button
					onClick={onMergeClick}
					variant='secondary'
					className='flex-1 rounded-full'
					disabled
				>
					<GitMerge />
					Merge
				</Button>

				<Button
					onClick={onLikeClick}
					variant='ghost'
					size='icon-sm'
				>
					<Share2 className='size-5' />
				</Button>
			</div>

			<Separator />

			{/* Training Dataset */}
			<div className='space-y-3'>
				<h3 className='font-semibold'>Training dataset</h3>
				<div className='flex flex-wrap gap-3'>
					<div className='flex items-center gap-2'>
						<Image
							src='/x.svg'
							alt='x image'
							width={16}
							height={16}
						/>
						{twitterPosts} Posts
					</div>
				</div>
			</div>
		</CardContent>
	);
}
