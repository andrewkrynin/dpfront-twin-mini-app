import type { Mission } from '@dpfront/core/v2/missions/missions.types';
import { cn } from '@dpfront/ui-system/index';
import { CircleCheck, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { getMissionIcon } from '@/lib/missions/getMissionIcon';

interface MissionBadgeProps {
	mission: Mission;
	onMissionClick?: (mission: Mission) => void;
}

export const MissionBadge = ({ mission, onMissionClick }: MissionBadgeProps) => {
	const isCompleted = mission.status === 'done';
	// Mission is locked only if it cannot be started AND is not completed
	const isLocked = !mission.canStart && !isCompleted;
	const isConnectMission = mission.action === 'connect';
	const iconUrl = getMissionIcon(mission.alias, mission.action, mission.appName);

	const getBadgeText = () => {
		return mission.appName || mission.alias.split('_').join(' ');
	};

	const handleClick = () => {
		if (!isLocked && onMissionClick) {
			onMissionClick(mission);
		}
	};

	return (
		<button
			type='button'
			className={cn('flex flex-col items-center gap-1 w-[70px] cursor-pointer bg-transparent border-none p-0', {
				'opacity-50': isLocked,
				'cursor-not-allowed': isLocked,
			})}
			onClick={handleClick}
			disabled={isLocked}
			aria-label={`${mission.title} - ${mission.points} points`}
		>
			{/* Badge Icon */}
			<div className='flex flex-col items-center gap-0.5 w-full'>
				<div className='relative w-[68px] h-[68px]'>
					<div
						className={cn('relative w-full h-full rounded-full overflow-hidden', {
							'opacity-50': isLocked,
						})}
					>
						{iconUrl ? (
							<Image
								src={iconUrl}
								alt={mission.title}
								fill
								className='object-cover'
								unoptimized
							/>
						) : (
							<div
								className={cn('absolute inset-0 flex items-center justify-center bg-gradient-to-br', {
									'from-chart-1 to-chart-2': !isCompleted,
									'from-green-500 to-emerald-500': isCompleted,
								})}
							>
								<span className='text-primary-foreground text-xs font-semibold text-center px-2'>{getBadgeText()}</span>
							</div>
						)}
					</div>

					{/* Completion indicator */}
					{isCompleted && (
						<div className='absolute -top-1 -right-1 w-5 h-5 '>
							<CircleCheck className='w-5 h-5 absolute -top-1 -right-1 text-green-500' />
						</div>
					)}
				</div>
				<p
					className={cn(
						'font-sans text-[10px] text-center w-full text-foreground leading-[1.2] h-[36px] flex items-center justify-center',
						{
							'text-muted-foreground': isLocked,
						},
					)}
				>
					{mission.title}
				</p>
			</div>

			{/* Points */}
			<div className='flex items-center justify-center gap-1 h-[18px] w-full'>
				<Sparkles
					className={cn('w-3.5 h-3.5 flex-shrink-0', {
						'text-yellow-400': !isLocked,
						'text-muted-foreground': isLocked,
					})}
				/>
				<p
					className={cn('font-sans text-[10px] text-center tabular-nums text-primary', {
						'text-muted-foreground': isLocked,
					})}
				>
					{mission.points}
				</p>
			</div>
		</button>
	);
};
