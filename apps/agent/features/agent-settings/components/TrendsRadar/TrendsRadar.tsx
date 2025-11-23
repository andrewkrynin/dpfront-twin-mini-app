import {
  Button,
  DiscreteSlider,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Label,
  Switch,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@dpfront/ui/index';
import { Info, Radar, Zap, ZapOff } from 'lucide-react';

import { useCallback, useMemo } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';

import { AgentSettingsFormSchema, TRENDS_INTENSITY_MAX } from '../../form/schema';

interface TrendsRadarProps {
  disabled?: boolean;
}

export const DEFAULT_FREQUENCY_OPTIONS = [
  { title: '1day', value: 1, description: 'Once per day' },
  { title: '8h', value: 3, description: 'Every 8 hours' },
  { title: '4h', value: 6, description: 'Every 4 hours' },
  { title: '2h', value: 12, description: 'Every 2 hours' },
];

export const TrendsRadar: React.FC<TrendsRadarProps> = ({ disabled = false }) => {
  const { control, getValues } = useFormContext<AgentSettingsFormSchema>();
  const liveFrequency = useWatch({ control, name: 'liveFrequency' });
  const frequency = useWatch({ control, name: 'frequency' });
  const trendsIntensity = useWatch({ control, name: 'trendsIntensity' });

  const getButtonClasses = useCallback(
    (optionValue: number) => {
      const baseClasses = 'transition-all duration-200';
      const activeClasses =
        getValues('frequency') === optionValue
          ? 'btn-primary ring-2 ring-primary/20'
          : 'btn-secondary hover:text-white';

      return `${baseClasses} ${activeClasses}`;
    },
    [frequency]
  );

  const StatusIcon = useMemo(() => {
    return liveFrequency ? Zap : ZapOff;
  }, [liveFrequency]);

  const formatTotalPoints = useCallback((points: number) => {
    if (points > 1000) {
      return `${(points / 1000).toFixed(1)}K`;
    }
    return points.toString();
  }, []);

  const totalPoints = useMemo(() => {
    const multiplier = liveFrequency ? 24 : frequency || 1;
    return (trendsIntensity || 0) * multiplier;
  }, [trendsIntensity, frequency, liveFrequency]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Radar className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold">Trends Radar</h2>
          <Tooltip>
            <TooltipTrigger type="button">
              <Info className="w-4 h-4 text-primary" />
            </TooltipTrigger>
            <TooltipContent className="max-w-sm">
              <p>
                Your agent will scan your timeline for trends and respond to them. You can choose to
                scan your timeline more or less frequently.
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Label className="text-sm font-medium">Frequency</Label>
            <Tooltip>
              <TooltipTrigger type="button">
                <Info className="w-4 h-4 text-primary" />
              </TooltipTrigger>
              <TooltipContent>
                <p>How often your timeline is scanned for trends</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <StatusIcon
                className={`w-4 h-4 transition-colors duration-200 ${
                  liveFrequency ? 'text-primary' : 'text-muted-foreground'
                }`}
              />
              <Label className="text-sm font-medium transition-colors duration-200">Live</Label>
            </div>

            <FormField
              control={control}
              name="liveFrequency"
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  disabled={disabled}
                  aria-label={`${field.value ? 'Disable' : 'Enable'} live trends monitoring`}
                  aria-describedby="live-toggle-tooltip"
                />
              )}
            />

            {/* Tooltip */}

            <Tooltip>
              <TooltipTrigger type="button">
                <Info className="w-4 h-4 text-primary" />
              </TooltipTrigger>
              <TooltipContent id="live-toggle-tooltip">
                <div className="space-y-1">
                  <p>Enable continuous real-time trends monitoring</p>
                </div>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
        <div className="w-full">
          <FormField<AgentSettingsFormSchema>
            control={control}
            disabled={liveFrequency}
            name="frequency"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="grid grid-cols-4 gap-2">
                    {DEFAULT_FREQUENCY_OPTIONS.map(option => (
                      <Tooltip key={option.value}>
                        <TooltipTrigger asChild>
                          <Button
                            type="button"
                            variant={option.value === field.value ? 'default' : 'outline'}
                            onClick={() => field.onChange(option.value)}
                            className={getButtonClasses(option.value)}
                            size="sm"
                            disabled={disabled || liveFrequency}
                            aria-pressed={field.value === option.value}
                            aria-label={`Select ${option.title} frequency${option.description ? `: ${option.description}` : ''}`}
                          >
                            {option.title}
                          </Button>
                        </TooltipTrigger>

                        {option.description && (
                          <TooltipContent>
                            <p>{option.description}</p>
                          </TooltipContent>
                        )}
                      </Tooltip>
                    ))}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {liveFrequency && (
          <div className="rounded-md bg-primary/10 border border-primary/20 p-3">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Live Mode Active</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Frequency selection is disabled. Your timeline is being monitored continuously.
            </p>
          </div>
        )}

        {/* Label and Tooltip */}
        <div className="flex items-center gap-2">
          <Label className="text-sm font-medium">Intensity</Label>

          <Tooltip>
            <TooltipTrigger type="button">
              <Info className="w-4 h-4 text-primary" />
            </TooltipTrigger>
            <TooltipContent>
              <p>How many posts are analyzed per scan</p>
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Intensity Slider */}
        <div className="relative mt-4 pt-12 pb-8 px-2">
          <FormField
            control={control}
            name="trendsIntensity"
            render={({ field }) => (
              <DiscreteSlider
                value={field.value}
                onChange={field.onChange}
                marks={[25, 50, 100, 250]}
                min={25}
                max={TRENDS_INTENSITY_MAX}
                step={1}
                disabled={disabled}
                aria-label="Radar intensity level"
                aria-describedby="total-points-display"
                config={{
                  showCurrentValue: true,
                  formatCurrentValue: (value: number) => `${value} Posts`,
                  showLabels: true,
                  showRange: true,
                  snapThreshold: 0,
                }}
              />
            )}
          />
        </div>

        {/* Total Points Display */}
        <div id="total-points-display" className="mt-4">
          <Label className="text-sm text-muted-foreground">
            Total Points:{' '}
            <span className="font-medium text-foreground">{formatTotalPoints(totalPoints)}</span>
            {liveFrequency && <span className="ml-1 text-xs text-primary">(Live Mode)</span>}
          </Label>

          {/* Additional context */}
          <div className="text-xs text-muted-foreground mt-1">
            {liveFrequency
              ? `${trendsIntensity} posts × 24 hours = ${totalPoints} total scans`
              : `${trendsIntensity} posts × ${frequency} times/day = ${totalPoints} total scans`}
          </div>
        </div>
      </div>
    </div>
  );
};
