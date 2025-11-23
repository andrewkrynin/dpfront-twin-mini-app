'use client';

import type { IDoppelganger } from '@dpfront/core/types';
import { Button } from '@dpfront/ui-system';
import { MessageCircle, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

interface DoppelgangerCardProps extends IDoppelganger {}

export function DoppelgangerCard(doppelganger: DoppelgangerCardProps) {
	const router = useRouter();
	const [isActive, setIsActive] = useState(false);
	const cardRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
				setIsActive(false);
			}
		};

		if (isActive) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isActive]);

	if (!doppelganger) return null;

	const { avatarImageUrl, name, description } = doppelganger;

	const backgroundImage = avatarImageUrl
		? `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("${avatarImageUrl}")`
		: undefined;

	const handleCardClick = (e: React.MouseEvent) => {
		if (window.innerWidth < 768) {
			const target = e.target as HTMLElement;
			const isButton = target.closest('button');

			if (!isButton) {
				e.stopPropagation();
				setIsActive(!isActive);
			}
		}
	};

	const openChatWithDoppelganger = (e: React.MouseEvent) => {
		e.stopPropagation();

		if (window.innerWidth < 768 && !isActive) {
			setIsActive(true);
			return;
		}
		router.push(`/dashboard/chats/${doppelganger.id}?doppelgangerId=${doppelganger.id}`);
	};

	const openProfilePage = (e: React.MouseEvent) => {
		e.stopPropagation();

		if (window.innerWidth < 768 && !isActive) {
			setIsActive(true);
			return;
		}
		router.push(`/dashboard/profile/${doppelganger.id}`);
	};

	return (
		<div
			ref={cardRef}
			role='button'
			tabIndex={0}
			onClick={handleCardClick}
			onKeyDown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					handleCardClick(e as unknown as React.MouseEvent);
				}
			}}
			className={`group relative h-[250px] flex flex-col justify-end items-start w-full overflow-hidden
			rounded-xl bg-gray-900 shadow-lg cursor-pointer
			transition-all duration-300 ease-out
			hover:scale-[1.02] hover:shadow-2xl
			focus-within:scale-[1.02] focus-within:shadow-2xl
			motion-reduce:transition-none motion-reduce:hover:transform-none
			${isActive ? 'scale-[1.02] shadow-2xl' : ''}`}
			style={{
				backgroundImage,
				backgroundSize: 'cover',
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat',
			}}
		>
			{/* Gradient Overlay */}
			<div
				className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-all duration-300
				group-hover:from-black/70 group-hover:via-black/40 group-hover:backdrop-blur-sm
				${isActive ? 'md:from-black/90 md:via-black/30 from-black/70 via-black/40 backdrop-blur-sm' : ''}`}
			/>

			{/* Glass Effect Overlay - Show on Hover or Active */}
			<div
				className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-md bg-black/20
				${isActive ? 'md:opacity-0 !opacity-100' : ''}`}
			/>

			{/* Action Buttons - Show on active (mobile) or hover (desktop) */}
			<div
				className={`absolute inset-0 flex items-center justify-center gap-3 opacity-0 md:group-hover:opacity-100 transition-all duration-300 z-10
				${isActive ? 'md:opacity-0 !opacity-100' : ''}`}
			>
				<Button
					onClick={openChatWithDoppelganger}
					size='lg'
					className='bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl'
				>
					<MessageCircle className='mr-2' />
					Chat
				</Button>
				<Button
					onClick={openProfilePage}
					size='lg'
					variant='secondary'
					className='shadow-xl'
				>
					<User className='mr-2' />
					Profile
				</Button>
			</div>

			{/* Content */}
			<div className='relative z-0 p-4 sm:p-5 lg:p-6 text-white transition-transform duration-300 ease-out group-hover:translate-y-[-2px] w-full'>
				<h3 className='mb-1 sm:mb-2 text-xl sm:text-2xl font-bold drop-shadow-lg transition-all duration-200 text-left'>
					{name}
				</h3>
				{description && (
					<p className='line-clamp-2 text-xs sm:text-sm text-gray-200 drop-shadow-md opacity-90 group-hover:opacity-100 transition-opacity duration-200 text-left'>
						{description}
					</p>
				)}
			</div>
		</div>
	);
}
