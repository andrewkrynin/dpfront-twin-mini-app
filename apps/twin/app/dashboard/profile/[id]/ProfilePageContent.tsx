'use client';

import { useDoppelgangersService } from '@dpfront/core/v2/doppelgangers';
import { Button } from '@dpfront/ui-system/components';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { use } from 'react';
import { AboutSection, ProfileCard } from '../components';
import ErrorState from './ErrorState';

interface ProfilePageContentProps {
	params: Promise<{ id: string }>;
}

// Helper function to format date
const formatDate = (date: Date | string | undefined): string => {
	if (!date) return '';
	try {
		return new Date(date).toLocaleDateString('en-GB', {
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
		});
	} catch {
		return '';
	}
};

const countMediaSources = (doppelganger: any, platform: string): number => {
	if (!doppelganger?.mediaSources) return 0;

	return doppelganger.mediaSources[platform]?.num_recent_posts || 0;
};

export default function ProfilePageContent({ params }: ProfilePageContentProps) {
	const router = useRouter();
	const { id } = use(params);
	const doppelgangerId = Number(id);

	const { doppelganger, isLoadingDoppelganger, doppelgangerError } = useDoppelgangersService({
		doppelgangerId,
		enabled: !!doppelgangerId && !isNaN(doppelgangerId),
	});

	// Error state
	if (doppelgangerError) {
		return <ErrorState message='We encountered an error while loading the doppelganger profile.' />;
	}

	// Invalid ID
	if (isNaN(doppelgangerId)) {
		return <ErrorState message='Invalid profile ID' />;
	}

	// Map doppelganger data to profile data
	const profileData = {
		name: doppelganger?.name || 'No Name',
		avatarUrl: doppelganger?.avatarImageUrl,
		createdDate: formatDate(doppelganger?.creationDate),
		createdBy: `User ${doppelganger?.ownerServiceUserId || 'Unknown'}`,
		twitterPosts: countMediaSources(doppelganger, 'x'),
		instagramPosts: countMediaSources(doppelganger, 'instagram'),
	};

	// Mock data for about section (keeping as requested)
	const aboutData = {
		bio: doppelganger?.description || 'No description available.',
		expertise: 'No expertise data available.',
		simplePleasures: 'No simple pleasures data available.',
		questions: [
			'What are your main interests?',
			"What's your favorite hobby?",
			'How do you spend your free time?',
			"What's your opinion on current events?",
		],
	};

	const handleChatClick = () => {
		router.push(`/dashboard/chats/${doppelgangerId}?doppelgangerId=${doppelgangerId}`);
	};

	const handleMergeClick = () => {
		console.log('Merge clicked for doppelganger:', doppelgangerId);
		// TODO: Implement merge functionality
	};

	const handleQuestionClick = (question: string) => {
		router.push(
			`/dashboard/chats/${doppelgangerId}?doppelgangerId=${doppelgangerId}&message=${encodeURIComponent(question)}`,
		);
	};

	return (
		<div className='container mx-auto p-8'>
			{/* Back Button */}
			<Button
				variant='ghost'
				size='sm'
				onClick={() => router.back()}
				className='mb-6 p-2 hover:bg-accent/50 transition-all duration-200 group'
			>
				<ArrowLeft className='size-5' />
			</Button>

			<div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
				{/* Left Column - Profile Card */}
				<div className='md:col-span-1'>
					<ProfileCard
						{...profileData}
						onChatClick={handleChatClick}
						onMergeClick={handleMergeClick}
						onLikeClick={() => console.log('Like clicked for:', doppelgangerId)}
						onShareClick={() => console.log('Share clicked for:', doppelgangerId)}
						onMoreClick={() => console.log('More clicked for:', doppelgangerId)}
					/>
				</div>

				{/* Right Column - About Section */}
				<div className='md:col-span-2'>
					<AboutSection
						{...aboutData}
						onQuestionClick={handleQuestionClick}
					/>
				</div>
			</div>
		</div>
	);
}
