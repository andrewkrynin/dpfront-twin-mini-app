import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { AgentSettingsFormData, agentSettingsService } from '../services/agent-settings.service';

export const useAgentSettings = (agentId: string) => {
  const queryClient = useQueryClient();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['agent-settings', agentId],
    queryFn: () => agentSettingsService.getSettings(agentId),
    enabled: !!agentId,
  });

  const { mutateAsync: saveSettings, isPending: isSaving } = useMutation({
    mutationFn: (data: AgentSettingsFormData) => agentSettingsService.updateSettings(agentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['agent-settings', agentId] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    settings: data,
    isLoading,
    isSaving,
    error,
    refetch,
    saveSettings,
  };
};
