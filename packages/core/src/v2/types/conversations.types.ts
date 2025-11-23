import type { Agent } from './agents.types';

export interface Conversation {
	conversation_id: string;
	title: string;
	created_at: string;
	updated_at: string;
	agent: Agent;
}

export interface ConversationsResponse {
	conversations: Conversation[];
	totalCount: number;
	limit: number;
	offset: number;
}
