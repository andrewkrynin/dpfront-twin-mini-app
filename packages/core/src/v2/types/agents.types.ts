export interface Agent {
	id: number;
	agentAiId: string;
	name: string;
	description: string;
	avatarImageUrl: string;
	isPublic: boolean;
	doppelgangerId: number;
	ownerServiceUserId: number;
	agentType: string;
	creationDate: string;
	updatedAt: string;
}