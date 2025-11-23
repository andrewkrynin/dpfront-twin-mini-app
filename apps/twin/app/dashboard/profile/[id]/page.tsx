import { Suspense } from 'react';
import ProfilePageContent from './ProfilePageContent';
import LoadingSkeleton from './LoadingSkeleton';

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
	return (
		<Suspense fallback={<LoadingSkeleton />}>
			<ProfilePageContent params={params} />
		</Suspense>
	);
}
