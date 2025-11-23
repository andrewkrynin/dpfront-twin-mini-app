import { Tooltip, TooltipContent, TooltipTrigger } from '@dpfront/ui/index';
import { Info, MessageCircle } from 'lucide-react';

import { AccountsManager } from './AccountsManager';
import { KeywordsManager } from './KeywordsManager';

interface RepliesProps {
  disabled?: boolean;
}

export const Replies: React.FC<RepliesProps> = ({ disabled = false }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MessageCircle className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold">Replies</h2>
          <Tooltip>
            <TooltipTrigger type="button">
              <Info className="w-4 h-4 text-primary" />
            </TooltipTrigger>
            <TooltipContent className="max-w-sm">
              <p>
                Your agent replies to tweets from selected accounts and on specific topics. Use this
                to engage in relevant conversations and grow visibility.
              </p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      <div className="space-y-4">
        <AccountsManager disabled={disabled} />
        <KeywordsManager disabled={disabled} />
      </div>
    </div>
  );
};
