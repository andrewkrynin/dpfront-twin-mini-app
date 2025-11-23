'use client';

import { Button, Card, CardContent } from '@dpfront/ui-system/components';
import { AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ErrorStateProps {
	message?: string;
}

export default function ErrorState({ message = 'Упс, что-то пошло не так' }: ErrorStateProps) {
	const router = useRouter();

	return (
		<div className='container mx-auto flex min-h-[60vh] items-center justify-center p-8'>
			<Card className='w-full max-w-md'>
				<CardContent className='flex flex-col items-center space-y-6 py-12 text-center'>
					<AlertCircle className='size-16 text-destructive' />
					<div className='space-y-2'>
						<h2 className='text-2xl font-bold'>Ошибка</h2>
						<p className='text-muted-foreground'>{message}</p>
					</div>
					<div className='flex gap-3'>
						<Button variant='outline' onClick={() => router.back()}>
							Назад
						</Button>
						<Button onClick={() => router.push('/dashboard/explore')}>На главную</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
