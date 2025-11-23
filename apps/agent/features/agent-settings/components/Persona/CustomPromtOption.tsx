import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Label,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@dpfront/ui/index';
import { Info, Loader2 } from 'lucide-react';

import { useFormContext, useWatch } from 'react-hook-form';

interface CustomPromtOptionProps {
  disabled?: boolean;
}

export const CustomPromtOption = ({ disabled = false }: CustomPromtOptionProps) => {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const personaOption = useWatch({ name: 'personaOption' });
  const customPrompt = useWatch({ name: 'customPrompt' });
  const backstory = useWatch({ name: 'backstory' });
  const isSelected = personaOption === 'customPrompt';

  const handleSelect = () => {
    if (disabled) return;
    if (personaOption === 'customPrompt') return;

    setValue('personaOption', 'customPrompt');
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
          <Label htmlFor="customPrompt" className="text-sm font-medium">
            Custom Prompt
          </Label>
          <Tooltip>
            <TooltipTrigger type="button">
              <Info className="w-4 h-4 text-primary" />
            </TooltipTrigger>
            <TooltipContent>
              <p>
                Manually write a prompt to shape your agent's personality. Great for creative or
                fictional characters.
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Configuration Options (only show when selected) */}
      {isSelected && (
        <div
          className={`space-y-4 transition-opacity duration-200 ${
            !isSelected ? 'opacity-40 pointer-events-none' : ''
          }`}
        >
          <div className="space-y-2">
            <FormField
              control={control}
              name="customPrompt"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Enter your custom prompt"
                      disabled={disabled}
                      style={{ minHeight: '120px' }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium block">
              Generated Backstory & Style Description
            </Label>

            <FormField
              control={control}
              name="backstory"
              render={({ field }) => (
                <Textarea
                  {...field}
                  className="min-h-32 resize-none"
                  placeholder="Describe your writing style, background, and tone..."
                  disabled={disabled}
                />
              )}
            />

            <p className="text-xs text-muted-foreground">
              This description helps the AI understand your unique voice and writing style.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
