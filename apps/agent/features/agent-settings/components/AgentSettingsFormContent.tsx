'use client';

import { Button, Card, CardContent, Form } from '@dpfront/ui/index';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';

import { FieldErrors, FormProvider } from 'react-hook-form';

import { useRouter } from 'next/navigation';

import { AgentSettingsFormSchema } from '../form/schema';
import { useAgentSettingsForm } from '../hooks';
import { Persona } from './Persona';
import { Replies } from './Replies';
import { TrendsRadar } from './TrendsRadar';

interface AgentSettingsFormContentProps {
  onSubmit: (
    data: AgentSettingsFormSchema,
    event?: React.BaseSyntheticEvent
  ) => void | Promise<void>;
  className?: string;
  showHeader?: boolean;
  showSaveButton?: boolean;
  saveButtonText?: string;
  externalLoading?: boolean;
  defaultValues?: AgentSettingsFormSchema;
}

export const AgentSettingsFormContent: React.FC<AgentSettingsFormContentProps> = ({
  onSubmit,
  className = '',
  showHeader = true,
  showSaveButton = true,
  saveButtonText = 'Save Configuration',
  externalLoading = false,
  defaultValues,
}) => {
  const methods = useAgentSettingsForm(defaultValues);
  const isLoading = externalLoading || false;
  const router = useRouter();

  const onValid = async (data: AgentSettingsFormSchema) => {
    try {
      await Promise.resolve(onSubmit(data));
      toast.success('Settings saved successfully');
      router.push('/dashboard');
    } catch (error) {
      toast.error('Failed to save settings');
    }
  };

  const onInvalid = (errors: FieldErrors<AgentSettingsFormSchema>) => {
    toast.error('Please fill in all fields');
  };

  const handleSubmit = methods.handleSubmit(onValid, onInvalid);
  const handleReset = () => {
    try {
      methods.reset();
      toast.info('Settings reset successfully');
    } catch (error) {
      toast.error('Failed to reset settings');
    }
  };

  return (
    <FormProvider {...methods}>
      <Form {...methods}>
        <form onSubmit={handleSubmit} className={`space-y-8 ${className} overflow-auto`}>
          {/* Form Header */}
          {showHeader && (
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Agent Settings</h1>
              <p className="text-muted-foreground">
                Configure your AI assistant to match your style and preferences
              </p>
            </div>
          )}

          <Card className="card-glow">
            <CardContent>
              <TrendsRadar disabled={isLoading} />
            </CardContent>
          </Card>

          <Card className="card-glow">
            <CardContent>
              <Replies disabled={isLoading} />
            </CardContent>
          </Card>

          <Card className="card-glow">
            <CardContent>
              <Persona disabled={isLoading} />
            </CardContent>
          </Card>

          {/* Form Actions */}
          {showSaveButton && (
            <div className="flex justify-end gap-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={handleReset} disabled={isLoading}>
                Reset
              </Button>
              <Button type="submit" disabled={isLoading} className="btn-primary">
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    {saveButtonText}
                  </>
                )}
              </Button>
            </div>
          )}
        </form>
      </Form>
    </FormProvider>
  );
};
