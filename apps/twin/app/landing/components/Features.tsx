const features = [
	{
		id: 1,
		icon: '✍🏻',
		text: 'Enter a public username to create a digital twin that mirrors personality and knowledge.',
	},
	{
		id: 2,
		icon: '⛓️',
		text: 'Instantly convert unstructured data into an agent-ready datastream ',
	},
	{
		id: 3,
		icon: '💰',
		text: 'Offer vectorized data streams to agent builders and developers to power their AI agents and tools.',
	},
];

const FeaturesCard: React.FC<{ text: string; icon: React.ReactNode }> = ({ text, icon }) => {
	return (
		<div className='rounded-2xl p-4 md:p-6 shadow-lg w-full text-center'>
			<div className='text-[32px] md:text-[48px] mb-3 md:mb-4'>{icon}</div>
			<div className='md:text-[18px] leading-relaxed'>{text}</div>
		</div>
	);
};

export const Features = () => {
	return (
		<div className='flex flex-col md:flex-row gap-4 max-w-6xl w-full'>
			{features.map((feature) => (
				<FeaturesCard
					key={feature.id}
					icon={feature.icon}
					text={feature.text}
				/>
			))}
		</div>
	);
};
