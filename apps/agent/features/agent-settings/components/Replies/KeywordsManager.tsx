'use client';

import {
  Badge,
  Button,
  Input,
  Label,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@dpfront/ui/index';
import { Info, Plus, X } from 'lucide-react';

import { useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';

import { AgentSettingsFormSchema } from '../../form/schema';

const MAX_KEYWORDS = 20;

export const KeywordsManager = ({ disabled = false }: { disabled?: boolean }) => {
  const {
    control,
    setValue,
    trigger,
    formState: { errors },
  } = useFormContext<AgentSettingsFormSchema>();

  const keywords = useWatch({ control, name: 'keywords' });
  const [draft, setDraft] = useState('');

  const trimmedDraft = draft.trim();

  const isAddDisabled =
    disabled || !trimmedDraft || keywords.includes(trimmedDraft) || keywords.length >= MAX_KEYWORDS;

  const handleAddKeyword = () => {
    if (keywords.length >= MAX_KEYWORDS) {
      return;
    }

    if (keywords.includes(trimmedDraft)) {
      return;
    }

    if (isAddDisabled) return;

    setValue('keywords', [...keywords, trimmedDraft], {
      shouldValidate: true,
    });
    setDraft('');
    trigger(['accounts', 'keywords']);
  };

  const handleRemoveKeyword = (keyword: string) => {
    setValue(
      'keywords',
      keywords.filter(k => k !== keyword)
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddKeyword();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Label className="text-sm font-medium">Keywords & Topics</Label>
        <Tooltip>
          <TooltipTrigger type="button">
            <Info className="w-4 h-4 text-primary" />
          </TooltipTrigger>
          <TooltipContent>
            <p>
              Set the keywords your agent should prioritize when deciding which tweets to reply to.
            </p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="Enter keyword"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          className="flex-1"
          disabled={disabled || keywords.length >= MAX_KEYWORDS}
          aria-label="Add keyword"
          onKeyDown={handleKeyDown}
        />

        <Button
          type="button"
          onClick={handleAddKeyword}
          size="sm"
          disabled={isAddDisabled}
          className="btn-secondary"
          aria-label="Add account"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {keywords.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {keywords.map((keyword: string) => (
            <Badge key={keyword} variant="secondary" className="flex items-center gap-1">
              {keyword}
              <button
                type="button"
                className="ml-1 p-0 border-0 bg-transparent cursor-pointer hover:text-destructive transition-colors"
                onClick={e => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleRemoveKeyword(keyword);
                }}
                aria-label={`Remove ${keyword}`}
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      <div className="text-xs text-muted-foreground">
        {keywords.length} of {MAX_KEYWORDS} keywords
      </div>

      {errors.keywords && <p className="text-sm text-destructive">{errors.keywords.message}</p>}
    </div>
  );
};
