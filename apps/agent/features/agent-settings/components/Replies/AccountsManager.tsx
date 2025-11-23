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

type AccountHandle = string;

const MAX_ACCOUNTS = 10;

const normalizeAccountHandle = (handle: string): string => {
  return handle.startsWith('@') ? handle : `@${handle}`;
};

export const AccountsManager = ({ disabled = false }: { disabled?: boolean }) => {
  const {
    control,
    setValue,
    formState: { errors },
    trigger,
  } = useFormContext<AgentSettingsFormSchema>();

  const accounts = useWatch({ control, name: 'accounts' });
  const [draft, setDraft] = useState('');

  const trimmedDraft = draft.trim();

  const isAddDisabled =
    disabled ||
    !trimmedDraft ||
    accounts.includes(normalizeAccountHandle(trimmedDraft)) ||
    accounts.length >= MAX_ACCOUNTS;

  const handleAddAccount = () => {
    if (accounts.length >= MAX_ACCOUNTS) {
      return;
    }

    if (accounts.includes(normalizeAccountHandle(trimmedDraft))) {
      return;
    }

    if (isAddDisabled) return;

    setValue('accounts', [...accounts, normalizeAccountHandle(trimmedDraft)], {
      shouldValidate: true,
    });

    setDraft('');
    trigger(['accounts', 'keywords']);
  };

  const handleRemoveAccount = (account: AccountHandle) => {
    setValue(
      'accounts',
      accounts.filter(a => a !== account)
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddAccount();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Label className="text-sm font-medium">Accounts</Label>
        <Tooltip>
          <TooltipTrigger type="button">
            <Info className="w-4 h-4 text-primary" />
          </TooltipTrigger>
          <TooltipContent>
            <p>
              Choose the Twitter accounts your agent should monitor and reply to when they post.
            </p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="username or @username"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          className="flex-1"
          disabled={disabled || accounts.length >= MAX_ACCOUNTS}
          aria-label="Add account"
          onKeyDown={handleKeyDown}
        />

        <Button
          type="button"
          onClick={handleAddAccount}
          size="sm"
          disabled={isAddDisabled}
          className="btn-secondary"
          aria-label="Add account"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {accounts.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {accounts.map((account: AccountHandle) => (
            <Badge key={account} variant="secondary" className="flex items-center gap-1">
              {account}
              <button
                type="button"
                className="ml-1 p-0 border-0 bg-transparent cursor-pointer hover:text-destructive transition-colors"
                onClick={e => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleRemoveAccount(account);
                }}
                aria-label={`Remove ${account}`}
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      <div className="text-xs text-muted-foreground">
        {accounts.length} of {MAX_ACCOUNTS} accounts
      </div>

      {errors.accounts && <p className="text-sm text-destructive">{errors.accounts.message}</p>}
    </div>
  );
};
