'use client';

import type { Mission, MissionGroup } from '@dpfront/core/v2/missions/missions.types';
import { useMissionsService } from '@dpfront/core/v2/missions/useMissionsService';
import { Spinner } from '@/components/common/Spinner';
import { MissionBadge } from '@/components/missions/MissionBadge';
import { useTwitterAuth } from '@/hooks/useTwitterAuth';

export default function MissionsPage() {
	const { missions, isLoadingMissions } = useMissionsService();
	const { connectTwitter } = useTwitterAuth();

	const handleMissionClick = (mission: Mission) => {
		console.log('Mission clicked:', mission);

		if (mission.action === 'connect' && mission.appName === 'X') {
			connectTwitter();
		}
	};

	if (isLoadingMissions) {
		return <Spinner text='Loading missions...' />;
	}

	if (!missions) {
		return <div className='p-4'>No missions available</div>;
	}

	const renderMissionGroup = (group: MissionGroup) => {
		// Check if this is a social media group (Twitter/Instagram)
		const isSocialMediaGroup =
			group.groupName.toLowerCase() === 'twitter' || group.groupName.toLowerCase() === 'instagram';

		// Check if this is the creator group
		const isCreatorGroup = group.groupName.toLowerCase() === 'creator';

		// Find the connect mission in social media groups
		const connectMission = group.missions.find((m) => m.action === 'connect');

		// Find the create_doppelganger mission in creator group
		const createDoppelgangerMission = group.missions.find((m) => m.alias === 'create_doppelganger');

		// Check if the group is locked
		const isGroupLocked =
			(isSocialMediaGroup && connectMission && connectMission.status !== 'done') ||
			(isCreatorGroup && createDoppelgangerMission && createDoppelgangerMission.status !== 'done');

		// Get the prerequisite mission to display
		const prerequisiteMission = isSocialMediaGroup ? connectMission : createDoppelgangerMission;

		return (
			<div
				key={group.groupName}
				className='mb-8'
			>
				<h2 className='font-sans text-2xl font-normal text-foreground mb-4 capitalize'>
					{group.groupName.replace('_', ' ')}
				</h2>

				{isGroupLocked && prerequisiteMission ? (
					<div className='flex flex-col items-center justify-center p-8 border-2 border-dashed border-border rounded-lg bg-muted/30'>
						<p className='text-sm text-muted-foreground text-center mb-4'>
							Complete the prerequisite mission to unlock all {group.groupName} missions
						</p>
						<div className='flex gap-4'>
							<MissionBadge
								mission={prerequisiteMission}
								onMissionClick={handleMissionClick}
							/>
						</div>
					</div>
				) : (
					<div className='flex flex-wrap gap-14'>
						{group.missions.map((mission) => (
							<MissionBadge
								key={mission.id}
								mission={mission}
								onMissionClick={handleMissionClick}
							/>
						))}
					</div>
				)}
			</div>
		);
	};

	return (
		<div className='p-8 pb-24'>
			<h1 className='font-sans text-4xl font-normal text-foreground mb-8'>Missions</h1>

			{missions.groups?.map(renderMissionGroup)}

			{missions.ungrouped && missions.ungrouped.length > 0 && (
				<div className='mb-8'>
					<h2 className='font-sans text-2xl font-normal text-foreground mb-4'>Other Missions</h2>
					<div className='flex flex-wrap gap-14'>
						{missions.ungrouped.map((mission) => (
							<MissionBadge
								key={mission.id}
								mission={mission}
								onMissionClick={handleMissionClick}
							/>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
