import { AgentRepliesResponse, agentServiceDeprecated } from '@dpfront/core/services';
import { useQuery } from '@tanstack/react-query';

export const useAgents = () => {
  const getAgentsQuery = useQuery({
    queryKey: ['agents'],
    queryFn: () => agentServiceDeprecated.getAgents(),
  });

  return {
    agents: getAgentsQuery.data,
    isGettingAgents: getAgentsQuery.isPending,
    error: getAgentsQuery.error,
  };
};

export const useAgentReplies = (
  agentId: string
): {
  replies: AgentRepliesResponse | undefined;
  isGettingReplies: boolean;
  error: unknown;
  refetch: () => void;
} => {
  const getAgentRepliesQuery = useQuery<AgentRepliesResponse, unknown>({
    queryKey: ['agentReplies', agentId],
    queryFn: async ({ queryKey }) => {
      const [, id] = queryKey as ['agentReplies', string];
      return agentServiceDeprecated.getAgentReplies(id);
    },
    enabled: !!agentId,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    staleTime: Infinity,
  });

  return {
    replies: getAgentRepliesQuery.data,
    isGettingReplies: getAgentRepliesQuery.isPending,
    error: getAgentRepliesQuery.error,
    refetch: getAgentRepliesQuery.refetch,
  };
};
