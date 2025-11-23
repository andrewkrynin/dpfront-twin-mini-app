import { zodResolver } from '@hookform/resolvers/zod';

import { useForm as useFormHook } from 'react-hook-form';

import agentSettingsFormSchema, { AgentSettingsFormSchema } from '../form/schema';

export const useAgentSettingsForm = (defaultValues?: Partial<AgentSettingsFormSchema>) => {
  return useFormHook<AgentSettingsFormSchema>({
    resolver: zodResolver(agentSettingsFormSchema),
    defaultValues: {
      frequency: 1,
      liveFrequency: false,
      trendsIntensity: 25,
      accounts: [],
      keywords: [],
      personaOption: 'myAccount',
      myAccountInfluence: 100,
      copyStyleInfluence: 100,
      copyStyleAccount: '',
      customPrompt: '',
      backstory: '',
      ...defaultValues,
    },
  });
};
