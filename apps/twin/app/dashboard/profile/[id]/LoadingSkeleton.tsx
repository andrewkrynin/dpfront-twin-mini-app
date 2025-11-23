import { Card, CardContent, Separator } from '@dpfront/ui-system/components';

export default function LoadingSkeleton() {
	return (
		<div className='container mx-auto p-8'>
			<div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
				{/* Left Column - Profile Card Skeleton */}
				<div className='md:col-span-1'>
					<Card>
						<CardContent className='space-y-6'>
							{/* Avatar Skeleton */}
							<div className='flex justify-center'>
								<div className='size-24 animate-pulse rounded-full bg-muted' />
							</div>

							{/* Name Skeleton */}
							<div className='space-y-2 text-center'>
								<div className='mx-auto h-6 w-3/4 animate-pulse rounded bg-muted' />
								<div className='mx-auto h-4 w-1/2 animate-pulse rounded bg-muted' />
							</div>

							{/* Buttons Skeleton */}
							<div className='flex gap-3'>
								<div className='h-9 flex-1 animate-pulse rounded-full bg-muted' />
								<div className='h-9 flex-1 animate-pulse rounded-full bg-muted' />
								<div className='size-8 animate-pulse rounded-full bg-muted' />
							</div>

							<Separator />

							{/* Training Dataset Skeleton */}
							<div className='space-y-3'>
								<div className='h-5 w-32 animate-pulse rounded bg-muted' />
								<div className='flex gap-3'>
									<div className='h-6 w-24 animate-pulse rounded bg-muted' />
								</div>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Right Column - About Section Skeleton */}
				<div className='md:col-span-2'>
					<Card>
						<CardContent className='space-y-8'>
							{/* Header Skeleton */}
							<div className='h-8 w-24 animate-pulse rounded bg-muted' />

							{/* Bio Skeleton */}
							<div className='space-y-2'>
								<div className='h-4 w-full animate-pulse rounded bg-muted' />
								<div className='h-4 w-full animate-pulse rounded bg-muted' />
								<div className='h-4 w-3/4 animate-pulse rounded bg-muted' />
							</div>

							{/* Sections Skeleton */}
							<div className='space-y-3'>
								<div className='h-6 w-48 animate-pulse rounded bg-muted' />
								<div className='h-4 w-full animate-pulse rounded bg-muted' />
							</div>

							<div className='space-y-3'>
								<div className='h-6 w-40 animate-pulse rounded bg-muted' />
								<div className='h-4 w-full animate-pulse rounded bg-muted' />
							</div>

							<Separator />

							{/* Questions Skeleton */}
							<div className='space-y-3'>
								{[1, 2, 3, 4].map((i) => (
									<div key={i} className='h-12 w-full animate-pulse rounded-lg bg-muted' />
								))}
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
