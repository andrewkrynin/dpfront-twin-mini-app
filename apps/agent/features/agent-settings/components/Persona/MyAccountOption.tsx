import {
  DiscreteSlider,
  FormField,
  Label,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@dpfront/ui/index';
import { Info } from 'lucide-react';
import { step } from 'viem/chains';

import { useFormContext, useWatch } from 'react-hook-form';

import { MY_ACCOUNT_INFLUENCE_MAX } from '../../form/schema';

interface MyAccountOptionProps {
  disabled?: boolean;
}

export const MyAccountOption: React.FC<MyAccountOptionProps> = ({ disabled = false }) => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();
  const personaOption = useWatch({ name: 'personaOption' });
  const myAccountInfluence = useWatch({ name: 'myAccountInfluence' });
  const isSelected = personaOption === 'myAccount';

  const handleSelect = () => {
    if (disabled) return;
    if (personaOption === 'myAccount') return;

    setValue('personaOption', 'myAccount');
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
            Use my account
          </Label>
          <Tooltip>
            <TooltipTrigger type="button">
              <Info className="w-4 h-4 text-primary" />
            </TooltipTrigger>
            <TooltipContent>
              <p>
                Upload your tweets for the agent to analyze. The more posts you provide, the better
                it can model your writing style, tone, and behavior.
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
          <div className="space-y-2 relative mt-4 pt-12 pb-8 px-2">
            <FormField
              control={control}
              name="myAccountInfluence"
              render={({ field }) => (
                <DiscreteSlider
                  value={myAccountInfluence || 100}
                  onChange={field.onChange}
                  marks={[100, 300, 500]}
                  min={100}
                  max={MY_ACCOUNT_INFLUENCE_MAX}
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
            <Label className="text-sm font-medium">Total Points: {myAccountInfluence}</Label>
          </div>
        </div>
      )}
    </div>
  );
};
