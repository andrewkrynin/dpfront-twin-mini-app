'use client';

import { useGetDoppelgangersPrivate } from '@dpfront/core/hooks';
import { DoppelgangerCard } from '@/components/cards';
import { Spinner } from '@/components/common/Spinner';

const Grid = () => {
	const { data: doppelgangers, isLoading } = useGetDoppelgangersPrivate();

	if (isLoading) return <Spinner text='Loading doppelgangers...' />;

	if (!doppelgangers || doppelgangers.length === 0) {
		return (
			<div className='flex flex-col items-center justify-center h-full p-8'>
				<h2 className='text-2xl font-semibold mb-4'>No Doppelgangers Found</h2>
				<p className='text-center text-gray-500'>
					You haven't created any doppelgangers yet. Start by creating one to see it listed here!
				</p>
			</div>
		);
	}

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

export default function MyDoppelgangersPage() {
	return <Grid />;
}
