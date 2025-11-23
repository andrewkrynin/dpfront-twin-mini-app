import {
  DiscreteSlider,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Input,
  Label,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@dpfront/ui/index';
import { Info } from 'lucide-react';
import { step } from 'viem/chains';

import { useFormContext, useWatch } from 'react-hook-form';

import { COPY_STYLE_INFLUENCE_MAX } from '../../form/schema';

interface CopyStyleOptionProps {
  disabled?: boolean;
}

export const CopyStyleOption: React.FC<CopyStyleOptionProps> = ({ disabled = false }) => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();
  const personaOption = useWatch({ name: 'personaOption' });
  const copyStyleInfluence = useWatch({ name: 'copyStyleInfluence' });
  const isSelected = personaOption === 'copyStyle';

  const handleSelect = () => {
    if (disabled) return;
    if (personaOption === 'copyStyle') return;

    setValue('personaOption', 'copyStyle');
  };

  const isDisabled = disabled;

  return (
    <div
      onClick={e => {
        e.stopPropagation();
        if (!disabled) {
          handleSelect();
        }
      }}
      className={`border rounded-lg p-4 transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'border-primary bg-primary/5 shadow-sm'
          : 'border-border bg-card/50 hover:border-primary/30'
      } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {/* Radio Option and Label */}
      <div className={`flex items-center space-x-2 ${isSelected ? 'mb-4' : ''}`}>
        <div className="w-4 h-4 rounded-full border-2 border-primary relative">
          {isSelected && (
            <div className="w-2 h-2 rounded-full bg-primary absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          )}
        </div>
        <div className="flex items-center space-x-2 flex-1">
          <Label htmlFor="myAccount" className="text-sm font-medium">
            Copy Another X Account
          </Label>
          <Tooltip>
            <TooltipTrigger type="button">
              <Info className="w-4 h-4 text-primary" />
            </TooltipTrigger>
            <TooltipContent>
              <p>
                Let the agent study any public Twitter profile. It analyzes that account's posts to
                replicate their voice and tone.
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Influence Slider (only show when selected) */}
      {isSelected && (
        <div
          className={`transition-opacity duration-200 ${
            !isSelected ? 'opacity-40 pointer-events-none' : ''
          }`}
        >
          <FormField
            control={control}
            disabled={disabled || !isSelected}
            name="copyStyleAccount"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="@handle of the account to copy"
                    disabled={disabled}
                    onClick={e => e.stopPropagation()}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        e.stopPropagation();
                      }
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-2 relative mt-4 pt-12 pb-8 px-2">
            <FormField
              control={control}
              name="copyStyleInfluence"
              render={({ field }) => (
                <DiscreteSlider
                  value={copyStyleInfluence || 100}
                  onChange={field.onChange}
                  marks={[100, 300, 500]}
                  min={100}
                  max={COPY_STYLE_INFLUENCE_MAX}
                  step={1}
                  disabled={disabled}
                  aria-label="Radar intensity level"
                  aria-describedby={'total-points-display'}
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
          <div className="flex items-center space-x-2 mt-4">
            <Label className="text-sm font-medium">Total Points: {copyStyleInfluence}</Label>
          </div>
        </div>
      )}
    </div>
  );
};
