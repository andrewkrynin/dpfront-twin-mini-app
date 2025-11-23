import { Button } from '@dpfront/ui-system/components';
import { ArrowUpRight } from 'lucide-react';

interface QuestionCardProps {
	question: string;
	onClick?: () => void;
}

export function QuestionCard({ question, onClick }: QuestionCardProps) {
	return (
		<Button
			onClick={onClick}
			variant='outline'
			className='h-auto w-full justify-between px-5 py-3 text-left rounded-full'
		>
			<span className='text-sm'>{question}</span>
			<ArrowUpRight className='size-5 shrink-0' />
		</Button>
	);
}
