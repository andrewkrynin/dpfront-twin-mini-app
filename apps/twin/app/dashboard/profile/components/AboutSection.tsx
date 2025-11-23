import { CardContent, Separator } from '@dpfront/ui-system/components';
import { QuestionCard } from './QuestionCard';

interface AboutSectionProps {
	bio: string;
	expertise: string;
	simplePleasures: string;
	questions: string[];
	onQuestionClick?: (question: string) => void;
}

export function AboutSection({ bio, expertise, simplePleasures, questions, onQuestionClick }: AboutSectionProps) {
	return (
		<CardContent className='space-y-8'>
			{/* About Header */}
			<h2 className='text-2xl font-bold'>About</h2>

			{/* Bio */}
			<div>
				<p className='leading-relaxed text-foreground'>{bio}</p>
			</div>

			{/* Expertise Section */}
			<div className='space-y-3'>
				<h3 className='text-lg font-semibold'>CZ's Area of Expertise</h3>
				<p className='text-base text-foreground'>{expertise}</p>
			</div>

			{/* Simple Pleasures Section */}
			<div className='space-y-3'>
				<h3 className='text-lg font-semibold'>My Simple Pleasures</h3>
				<p className='text-base text-foreground'>{simplePleasures}</p>
			</div>

			<Separator />

			{/* Questions Section */}
			<div className='space-y-3'>
				{questions.map((question) => (
					<QuestionCard
						key={question}
						question={question}
						onClick={() => onQuestionClick?.(question)}
					/>
				))}
			</div>
		</CardContent>
	);
}
