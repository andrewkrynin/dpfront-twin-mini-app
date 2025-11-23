import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { agentServiceDeprecated } from '../../services/agent.service';
import { getErrorMessage } from '../types/errors.types';
import { agentServiceV2 } from './agents.service';

export interface GetOrCreateDefaultAgentParams {
	doppelgangerId: number;
	properties: {
		name: string;
		description: string;
		avatarImageUrl: string;
		isPublic: boolean;
	};
}

export const useGetOrCreateDefaultAgent = () => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: ({ doppelgangerId, properties }: GetOrCreateDefaultAgentParams) =>
			agentServiceV2.getOrCreateDefaultAgent(doppelgangerId, properties),
		onSuccess: (_data, variables) => {
			queryClient.invalidateQueries({ queryKey: ['doppelgangers', variables.doppelgangerId] });
			queryClient.invalidateQueries({ queryKey: ['agents'] });
		},
		onError: (error: Error) => {
			toast.error(getErrorMessage(error) || 'Failed to create or retrieve agent. Please try again.');
		},
	});

	return {
		getOrCreateDefaultAgent: mutation.mutateAsync,
		isCreatingAgent: mutation.isPending,
		error: mutation.error,
		agentData: mutation.data,
	};
};

export const useCreateConversation = () => {
	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: async (agentId: number) => {
			return agentServiceDeprecated.createConversation(agentId);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['conversations'] });
		},
		onError: (error: Error) => {
			toast.error(getErrorMessage(error) || 'Failed to create conversation. Please try again.');
		},
	});

	return {
		createConversation: mutation.mutateAsync,
		isCreatingConversation: mutation.isPending,
		error: mutation.error,
		conversationData: mutation.data,
	};
};
