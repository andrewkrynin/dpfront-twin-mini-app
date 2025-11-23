'use client';

import { useGetDoppelgangersPublic } from '@dpfront/core/hooks';
import { DoppelgangerCard } from '@/components/cards';
import { Spinner } from '@/components/common/Spinner';

const Grid = () => {
	const { data: doppelgangers, isLoading } = useGetDoppelgangersPublic();

	if (isLoading) return <Spinner text='Loading doppelgangers...' />;

	return (
		<div className='grid gap-4 p-4 grid-cols-1 sm:grid-cols-3'>
			{doppelgangers?.map((doppelganger) => (
				<DoppelgangerCard
					key={doppelganger.id}
					{...doppelganger}
				/>
			))}
		</div>
	);
};

export default function ExplorePage() {
	return <Grid />;
}
