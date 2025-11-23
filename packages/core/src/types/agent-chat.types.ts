export interface AgentConversation {
	id: string;
	agentId: string;
	conversationId: string;
	createdAt: Date;
	updatedAt: Date;
}

export interface RelevantDocumentsRetrievalResult {
	input_query: string;
	relevant_document_ids: string[];
}

export interface ToolCallResultAvailableEvent {
	type: StreamEventType.ToolCallResultAvailable;
	data: {
		tool_name: string;
		result: {
			RetrievedRelevantDocuments?: RelevantDocumentsRetrievalResult;
			[key: string]: any;
		};
	};
}

export interface ErrorEvent {
	type: StreamEventType.Error;
	data: {
		message: string;
		code?: string;
	};
}

export interface DoneEvent {
	type: StreamEventType.Done;
	data: Record<string, never>;
}

export interface ChatMessage {
	id: string;
	role: 'user' | 'agent';
	content: string;
	timestamp: Date;
	toolCalls?: ToolCall[];
	isStreaming?: boolean;
}

export interface ToolCall {
	toolName: string;
	description: string;
	result?: any;
	retrievedDocuments?: string[];
}

// Request/Response Types
export interface CreateConversationResponse {
	conversationId: string;
}

export interface CreateResponseStreamRequest {
	userQuery: string;
}

export interface AgentChatState {
	conversationId: string | null;
	messages: ChatMessage[];
	isStreaming: boolean;
	error: Error | null;
	currentToolCalls: ToolCall[];
}

export enum StreamEventType {
	ToolCallInitiated = 'ToolCallInitiated',
	ToolCallResultAvailable = 'ToolCallResultAvailable',
	ResponseGenerationInitiated = 'ResponseGenerationInitiated',
	ResponseTextChunk = 'ResponseTextChunk',
	Error = 'Error',
	Done = 'Done',
}

export interface BaseStreamEvent<T extends StreamEventType, D = unknown> {
	type: T;
	data: D;
}

export type ToolCallInitiatedEvent = BaseStreamEvent<
	StreamEventType.ToolCallInitiated,
	{
		tool_name: string;
		description: string;
	}
>;

export type ToolCallResultEvent = BaseStreamEvent<
	StreamEventType.ToolCallResultAvailable,
	{
		tool_name: string;
		result?: unknown;
		retrievedDocuments?: string[];
	}
>;

export type ResponseGenerationInitiatedEvent = BaseStreamEvent<
	StreamEventType.ResponseGenerationInitiated,
	Record<string, never>
>;

export type ResponseTextChunkEvent = BaseStreamEvent<
	StreamEventType.ResponseTextChunk,
	{
		text: string;
	}
>;

export type StreamErrorEvent = BaseStreamEvent<
	StreamEventType.Error,
	{
		message: string;
		code?: string;
	}
>;

export type StreamEvent =
	| ToolCallInitiatedEvent
	| ToolCallResultEvent
	| ResponseGenerationInitiatedEvent
	| ResponseTextChunkEvent
	| ErrorEvent
	| DoneEvent;

export interface ToolCall {
	toolName: string;
	description: string;
	result?: any;
	retrievedDocuments?: string[];
}

export interface UseStreamingChatOptions {
	agentId?: number;
	conversationId?: string;
	doppelgangerId?: number;
	doppelgangerProperties?: {
		name: string;
		description: string;
		avatarImageUrl: string;
		isPublic: boolean;
	};
	onError?: (error: Error) => void;
	onMessageComplete?: (message: ChatMessage) => void;
}

export interface UseStreamingChatReturn {
	messages: ChatMessage[];
	isStreaming: boolean;
	isLoading: boolean;
	error: Error | null;
	agentId: number | null;
	conversationId: string | null;
	sendMessage: (content: string, overrideAgentId?: number) => Promise<void>;
	cancelStream: () => void;
	clearMessages: () => void;
}
