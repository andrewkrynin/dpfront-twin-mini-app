export enum AgentType {
	DEFAULT = 'default',
	PERSONAL_ASSISTANT = 'personal_assistant',
	EXPERT = 'expert',
}

export interface MediaSourceData {
	platform: string;
	username: string;
	num_recent_posts: number;
}

export interface MediaSources {
	x?: MediaSourceData;
	instagram?: MediaSourceData;
}

export interface Doppelganger {
	readonly id: number;
	readonly doppelgangerAiId: string;
	readonly ownerServiceUserId: number;
	name: string;
	description?: string;
	avatarImageUrl?: string;
	isPublic?: boolean;
	readonly creationDate: Date | string;
	readonly updatedAt: Date | string;
	mediaSources: MediaSources;
	defaultForAgentType?: AgentType | null;
	isChatPaid?: boolean;
}

export type DoppelgangerProperties = Partial<
	Omit<
		Doppelganger,
		| 'id'
		| 'doppelgangerAiId'
		| 'ownerServiceUserId'
		| 'mediaSources'
		| 'creationDate'
		| 'updatedAt'
		| 'defaultForAgentType'
		| 'isChatPaid'
	>
>;

export interface CreateDoppelgangerParams {
	ownerServiceUserId: number;
	doppelgangerProperties: DoppelgangerProperties;
}

export interface CreateDoppelgangerAnswer {
	id: number;
	doppelgangerAiId: string;
}

export interface SetDoppelgangerSourceParams {
	platform: string;
	username: string;
	num_recent_posts: number;
}
