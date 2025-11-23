'use client';

import { Suspense } from 'react';
import ChatPageComponent from './ChatPageComponent';

interface ChatPageWrapperProps {
	params: Promise<{ id: string }>;
}

export default function ChatPageWrapper({ params }: ChatPageWrapperProps) {
	return (
		<Suspense
			fallback={
				<div className='flex-1 flex items-center justify-center'>
					<div className='text-center'>
						<div className='w-8 h-8 animate-spin mx-auto text-[#5800C3] border-2 border-[#C2C4F9] border-t-[#5800C3] rounded-full'></div>
						<p className='text-[#687699] mt-3'>Loading chat...</p>
					</div>
				</div>
			}
		>
			<ChatPageComponent params={params} />
		</Suspense>
	);
}
