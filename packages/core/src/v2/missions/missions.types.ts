export type MissionStatus = 'todo' | 'in_progress' | 'done';

export type MissionAction =
	| 'download_app'
	| 'login'
	| 'chat'
	| 'connect'
	| 'follow'
	| 'tag'
	| 'refer'
	| 'create_doppelganger'
	| 'publish'
	| 'merge'
	| 'launch_agent';

export type ValidationStrategy = 'automatic' | 'manual' | 'none';

export interface MissionPrerequisite {
	id: number;
	title: string;
	alias: string;
}

export interface UserMission {
	id: number;
	userId: number;
	missionId: number;
	status: MissionStatus;
	completedAt: string | null;
	metadata: Record<string, unknown> | null;
	createdAt: string;
	updatedAt: string;
}

export interface Mission {
	id: number;
	title: string;
	description: string;
	action: MissionAction;
	points: number;
	link: string | null;
	iosLink: string | null;
	androidLink: string | null;
	isRepeatable: boolean;
	isActive: boolean;
	platform: string | null;
	appName: string | null;
	alias: string;
	group: string;
	missionType: string | null;
	validationRules: Record<string, unknown> | null;
	validationStrategy: ValidationStrategy;
	requiresValidation: boolean;
	createdAt: string;
	updatedAt: string;
	userMissions: UserMission[];
	status: MissionStatus;
	completedAt: string | null;
	canStart: boolean;
	canComplete: boolean;
	lockReason?: string;
	prerequisites: MissionPrerequisite[];
}

export interface MissionGroup {
	groupName: string;
	missions: Mission[];
}

export interface MissionsResponse {
	groups: MissionGroup[];
	ungrouped: Mission[];
}

export interface StartMissionRequest {
	missionId: number;
}

export interface CompleteMissionRequest {
	missionId: number;
	metadata?: Record<string, unknown>;
}

export interface MissionActionResponse {
	success: boolean;
	message: string;
	mission?: Mission;
}
