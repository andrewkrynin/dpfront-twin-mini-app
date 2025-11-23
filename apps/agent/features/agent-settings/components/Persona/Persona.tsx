import { Tooltip, TooltipContent, TooltipTrigger } from '@dpfront/ui/index';
import { Info, User } from 'lucide-react';

import { CopyStyleOption } from './CopyStyleOption';
import { CustomPromtOption } from './CustomPromtOption';
import { MyAccountOption } from './MyAccountOption';

interface PersonaProps {
  disabled?: boolean;
}

export const Persona: React.FC<PersonaProps> = ({ disabled = false }) => {
  console.log('Persona');

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <User className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold">Persona</h2>
          <Tooltip>
            <TooltipTrigger type="button">
              <Info className="w-4 h-4 text-primary" />
            </TooltipTrigger>
            <TooltipContent className="max-w-sm">
              <p>Customize how your Twitter agent thinks, speaks, and interacts.</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      <div className="space-y-4">
        <MyAccountOption disabled={disabled} />
        <CopyStyleOption disabled={disabled} />
        <CustomPromtOption disabled={disabled} />
      </div>
    </div>
  );
};
