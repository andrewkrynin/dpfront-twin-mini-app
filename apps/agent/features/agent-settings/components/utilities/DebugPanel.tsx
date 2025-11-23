'use client';

type DebugPanelProps = {
  isLoadingSettings: boolean;
  isSaving: boolean;
  hasSettings: boolean;
};

export function DebugPanel({ isLoadingSettings, isSaving, hasSettings }: DebugPanelProps) {
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="mt-8 p-4 bg-muted rounded-lg">
      <h3 className="text-sm font-medium mb-2">Debug Info</h3>
      <div className="text-xs text-muted-foreground space-y-1">
        <p>Loading: {isLoadingSettings ? 'Yes' : 'No'}</p>
        <p>Saving: {isSaving ? 'Yes' : 'No'}</p>
        <p>Settings loaded: {hasSettings ? 'Yes' : 'No'}</p>
        <p>Mock Service: Active</p>
      </div>
    </div>
  );
}
