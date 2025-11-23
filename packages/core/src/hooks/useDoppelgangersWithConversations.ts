import { agentServiceDeprecated } from '@dpfront/core/services/agent.service';
import { doppelgangerService } from '@dpfront/core/services/doppelganger.service';
import { useQueries } from '@tanstack/react-query';

import { useGetOrCreateDefaultAgent } from '../v2';

export function useDoppelgangersWithConversations() {
	const { getOrCreateDefaultAgent } = useGetOrCreateDefaultAgent();

	const {
		data: doppelgangersData,
		isLoading: isLoadingDoppelgangers,
		error: doppelgangersError,
		refetch: refetchDoppelgangers,
	} = useQueries({
		queries: [
			{
				queryKey: ['doppelgangers'],
				queryFn: async () => {
					const result = await doppelgangerService.getDoppelgangersPublic();
					return result || [];
				},
				staleTime: 30000,
				gcTime: 5 * 60 * 1000,
			},
		],
	})[0];

	const doppelgangers = doppelgangersData || [];

	const conversationsQueries = useQueries({
		queries: doppelgangers.map((doppelganger) => ({
			queryKey: ['agent-conversations', doppelganger.id],
			queryFn: async () => {
				try {
					const agentData = await getOrCreateDefaultAgent({
						doppelgangerId: doppelganger.id,
						properties: {
							name: doppelganger.name || '',
							description: doppelganger.description || '',
							avatarImageUrl: doppelganger.avatarImageUrl || '',
							isPublic: true,
						},
					});

					const result = await agentServiceDeprecated.getConversations(agentData.id);

					return result.conversations.map((conv) => ({
						agentId: agentData.id,
						doppelgangerId: doppelganger.id,
						conversationId: conv.conversation_id,
						title: conv.title,
					}));
				} catch (error) {
					console.error(`Failed to fetch conversations for ${doppelganger.id}:`, error);
					return [];
				}
			},
			enabled: !!doppelganger.id && !isLoadingDoppelgangers,
			staleTime: 30000,
			gcTime: 5 * 60 * 1000,
		})),
	});

	const allConversations = doppelgangers
		.map((doppelganger, index) => ({
			doppelgangerId: doppelganger.id,
			conversations: conversationsQueries[index]?.data || [],
			isLoading: conversationsQueries[index]?.isLoading || false,
			error: conversationsQueries[index]?.error as Error | null,
		}))
		.filter((item) => !!item.doppelgangerId);

	const isLoadingConversations = conversationsQueries.some((q) => q.isLoading);
	const isLoading = isLoadingDoppelgangers || isLoadingConversations;

	const hasError = !!doppelgangersError || conversationsQueries.some((q) => q.isError);

	const refetch = () => {
		refetchDoppelgangers();
		conversationsQueries.forEach((q) => q.refetch());
	};

	return {
		doppelgangers,
		allConversations,
		isLoading,
		isLoadingDoppelgangers,
		isLoadingConversations,
		hasError,
		refetch,
	};
}
