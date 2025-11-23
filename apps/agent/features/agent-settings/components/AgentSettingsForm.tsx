import { toast } from 'sonner';

import { AgentSettingsFormSchema } from '../form/schema';
import { AgentSettingsFormContent } from './AgentSettingsFormContent';

interface AgentSettingsFormProps {
  onSubmit: (data: any) => void;
  isLoading: boolean;
  defaultValues: any;
}

export const AgentSettingsForm: React.FC<AgentSettingsFormProps> = ({
  isLoading,
  defaultValues,
  onSubmit,
}) => {
  const handleSubmit = async (data: AgentSettingsFormSchema) => {
    try {
      onSubmit(data);
    } catch (error) {
      toast.error('Failed to save settings');
    }
  };

  return (
    <AgentSettingsFormContent
      onSubmit={handleSubmit}
      externalLoading={isLoading}
      defaultValues={defaultValues}
    />
  );
};
