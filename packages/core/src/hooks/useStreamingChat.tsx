import type { SSEStreamController } from '@dpfront/core/lib/api/types';
import { agentServiceDeprecated } from '@dpfront/core/services/agent.service';

import { useEffect, useRef, useState } from 'react';
import {
	type ChatMessage,
	type StreamEvent,
	StreamEventType,
	type UseStreamingChatOptions,
	type UseStreamingChatReturn,
} from '../types';
import { useCreateConversation, useGetOrCreateDefaultAgent } from '../v2/agents/useAgents';

export function useStreamingChat({
	agentId: initialAgentId,
	conversationId: initialConversationId,
	doppelgangerId,
	doppelgangerProperties,
	onError,
	onMessageComplete,
}: UseStreamingChatOptions): UseStreamingChatReturn {
	const [messages, setMessages] = useState<ChatMessage[]>([]);
	const [agentId, setAgentId] = useState<number | null>(initialAgentId || null);
	const [conversationId, setConversationId] = useState<string | null>(initialConversationId || null);
	const [isLoadingHistory, setIsLoadingHistory] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const isStreaming = messages.some((msg) => msg.isStreaming === true);

	const streamControllerRef = useRef<SSEStreamController | null>(null);
	const currentMessageIdRef = useRef<string | null>(null);

	const { getOrCreateDefaultAgent, isCreatingAgent } = useGetOrCreateDefaultAgent();
	const { createConversation, isCreatingConversation } = useCreateConversation();

	useEffect(() => {
		if (initialAgentId && initialConversationId) {
			setIsLoadingHistory(true);
			agentServiceDeprecated
				.getConversation(initialAgentId, initialConversationId)
				.then((data) => {
					const loadedMessages: ChatMessage[] = data.messages.map((msg) => ({
						id: `${msg.role}-${msg.timestamp}`,
						role: msg.role,
						content: msg.content,
						timestamp: new Date(msg.timestamp),
						toolCalls: msg.toolCalls,
					}));
					setMessages(loadedMessages);
					setAgentId(initialAgentId);
					setConversationId(initialConversationId);
				})
				.catch((err) => {
					const errorObj = err instanceof Error ? err : new Error('Failed to load conversation');
					setError(errorObj);
					onError?.(errorObj);
				})
				.finally(() => {
					setIsLoadingHistory(false);
				});
		}
	}, [initialAgentId, initialConversationId, onError]);

	const handleStreamEvent = (event: StreamEvent) => {
		const messageId = currentMessageIdRef.current;
		if (!messageId) return;

		switch (event.type) {
			case StreamEventType.ToolCallInitiated:
				setMessages((prev) =>
					prev.map((msg) =>
						msg.id === messageId
							? {
									...msg,
									toolCalls: [
										...(msg.toolCalls || []),
										{
											toolName: event.data.tool_name,
											description: event.data.description,
										},
									],
								}
							: msg,
					),
				);
				break;

			case StreamEventType.ToolCallResultAvailable:
				setMessages((prev) =>
					prev.map((msg) => {
						if (msg.id !== messageId) return msg;

						const toolCalls = (msg.toolCalls || []).map((tc) =>
							tc.toolName === event.data.tool_name
								? {
										...tc,
										result: event.data.result,
										retrievedDocuments: event.data.retrievedDocuments,
									}
								: tc,
						);

						return { ...msg, toolCalls };
					}),
				);
				break;

			case StreamEventType.ResponseTextChunk:
				setMessages((prev) =>
					prev.map((msg) => (msg.id === messageId ? { ...msg, content: msg.content + event.data.text } : msg)),
				);
				break;

			case StreamEventType.Error: {
				const streamError = new Error(event.data.message);
				setError(streamError);
				onError?.(streamError);
				// Mark message as not streaming on error
				setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, isStreaming: false } : msg)));
				currentMessageIdRef.current = null;
				break;
			}

			case StreamEventType.Done: {
				setMessages((prev) => {
					const updated = prev.map((msg) => (msg.id === messageId ? { ...msg, isStreaming: false } : msg));
					const completedMessage = updated.find((msg) => msg.id === messageId);
					if (completedMessage) {
						onMessageComplete?.(completedMessage);
					}
					return updated;
				});
				currentMessageIdRef.current = null;
				break;
			}
		}
	};

	const sendMessage = async (content: string, overrideAgentId?: number) => {
		try {
			setError(null);
			let currentAgentId = overrideAgentId || agentId;
			let currentConversationId = conversationId;

			// Step 1: Create agent if needed (new chat scenario)
			if (!currentAgentId && doppelgangerId && doppelgangerProperties) {
				const agent = await getOrCreateDefaultAgent({ doppelgangerId, properties: doppelgangerProperties });
				currentAgentId = agent.id;
				setAgentId(agent.id);
			}

			if (!currentAgentId) {
				throw new Error('Agent ID is required');
			}

			// Step 2: Create conversation if needed
			if (!currentConversationId) {
				const conv = await createConversation(currentAgentId);
				currentConversationId = conv.conversationId;
				setConversationId(conv.conversationId);
			}

			// Step 3: Add user message
			const userMessageId = `user-${Date.now()}`;
			const userMessage: ChatMessage = {
				id: userMessageId,
				role: 'user',
				content,
				timestamp: new Date(),
			};
			setMessages((prev) => [...prev, userMessage]);

			// Step 4: Create agent message placeholder
			const agentMessageId = `agent-${Date.now()}`;
			const agentMessage: ChatMessage = {
				id: agentMessageId,
				role: 'agent',
				content: '',
				timestamp: new Date(),
				isStreaming: true,
				toolCalls: [],
			};
			setMessages((prev) => [...prev, agentMessage]);
			currentMessageIdRef.current = agentMessageId;

			// Step 5: Start streaming
			const controller = await agentServiceDeprecated.createResponseStream(
				currentAgentId,
				currentConversationId,
				content,
				handleStreamEvent,
				(err) => {
					setError(err);
					onError?.(err);
					// Mark message as not streaming on error
					if (currentMessageIdRef.current) {
						setMessages((prev) =>
							prev.map((msg) => (msg.id === currentMessageIdRef.current ? { ...msg, isStreaming: false } : msg)),
						);
						currentMessageIdRef.current = null;
					}
				},
				() => {
					// Stream completed - emit Done event
					if (currentMessageIdRef.current) {
						handleStreamEvent({
							type: StreamEventType.Done,
							data: {},
						});
					}
				},
			);

			streamControllerRef.current = controller;
		} catch (err) {
			const errorObj = err instanceof Error ? err : new Error('Failed to send message');
			setError(errorObj);
			onError?.(errorObj);
			// Clean up streaming state on error
			if (currentMessageIdRef.current) {
				setMessages((prev) =>
					prev.map((msg) => (msg.id === currentMessageIdRef.current ? { ...msg, isStreaming: false } : msg)),
				);
				currentMessageIdRef.current = null;
			}
		}
	};

	const cancelStream = () => {
		streamControllerRef.current?.abort();

		// Mark current streaming message as completed
		if (currentMessageIdRef.current) {
			setMessages((prev) =>
				prev.map((msg) => (msg.id === currentMessageIdRef.current ? { ...msg, isStreaming: false } : msg)),
			);
			currentMessageIdRef.current = null;
		}
	};

	const clearMessages = () => {
		setMessages([]);
		setAgentId(null);
		setConversationId(null);
		setError(null);
	};

	return {
		messages,
		isStreaming,
		isLoading: isLoadingHistory || isCreatingAgent || isCreatingConversation,
		error,
		agentId,
		conversationId,
		sendMessage,
		cancelStream,
		clearMessages,
	};
}
