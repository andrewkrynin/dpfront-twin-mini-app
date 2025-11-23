'use client';

import { useAgentSettings } from '@dpfront/core/hooks';

import { useSearchParams } from 'next/navigation';

import AppLayout from '@/components/AppLayout';
import {
  AgentSettingsForm,
  DebugPanel,
  EmptyState,
  ErrorState,
  LoadingState,
} from '@/features/agent-settings';

export default function AgentSettingsPage() {
  const searchParams = useSearchParams();
  const agentId = searchParams.get('agent');

  const { settings, isLoading, isSaving, error, refetch, saveSettings } = useAgentSettings(
    agentId ?? ''
  );

  if (isLoading) {
    return (
      <AppLayout>
        <LoadingState />
      </AppLayout>
    );
  }

  if (error) {
    return (
      <AppLayout>
        <ErrorState onRetry={refetch} />
      </AppLayout>
    );
  }

  if (!settings) {
    return (
      <AppLayout>
        <EmptyState />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto p-6 max-w-4xl">
          <AgentSettingsForm
            onSubmit={saveSettings}
            isLoading={isSaving}
            defaultValues={settings}
          />

          <DebugPanel isLoadingSettings={isLoading} isSaving={isSaving} hasSettings={!!settings} />
        </div>
      </div>
    </AppLayout>
  );
}
