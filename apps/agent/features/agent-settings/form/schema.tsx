'use client';

import { z } from 'zod';

export const TRENDS_INTENSITY_MAX = 250;
export const MY_ACCOUNT_INFLUENCE_MAX = 500;
export const COPY_STYLE_INFLUENCE_MAX = 500;

const agentSettingsFormSchema = z
  .object({
    frequency: z
      .number()
      .min(1, 'Frequency must be at least 1')
      .max(24, 'Frequency must be at most 24'),
    liveFrequency: z.boolean(),
    trendsIntensity: z.number().min(1).max(TRENDS_INTENSITY_MAX),
    accounts: z.array(z.string()).max(10, 'At most 10 accounts are allowed'),
    keywords: z.array(z.string()).max(20, 'At most 20 keywords are allowed'),
    personaOption: z.enum(['myAccount', 'copyStyle', 'customPrompt']),
    myAccountInfluence: z.number().min(100).max(MY_ACCOUNT_INFLUENCE_MAX).optional(),
    copyStyleInfluence: z.number().min(100).max(COPY_STYLE_INFLUENCE_MAX).optional(),
    copyStyleAccount: z
      .string()
      .transform(val => (val.trim() === '' ? undefined : val))
      .refine(val => val === undefined || val.length >= 3, {
        message: 'Must be at least 3 characters',
      })
      .optional(),
    customPrompt: z
      .string()
      .transform(val => (val.trim() === '' ? undefined : val))
      .optional(),

    backstory: z.string().optional(),
  })
  .refine(
    data => {
      if (data.personaOption === 'customPrompt') {
        return !!data.customPrompt?.trim();
      }
      return true;
    },
    {
      message: 'Custom prompt is required',
      path: ['customPrompt'],
    }
  )
  .refine(
    data => {
      if (data.personaOption === 'copyStyle') {
        return !!data.copyStyleAccount?.trim();
      }
      return true;
    },
    {
      message: 'Copy style account is required',
      path: ['copyStyleAccount'],
    }
  )
  .refine(
    data => {
      const hasAccounts = data.accounts.length > 0;
      const hasKeywords = data.keywords.length > 0;

      return hasAccounts || hasKeywords;
    },
    {
      message: 'At least one account or keyword is required',
      path: ['accounts'],
    }
  )
  .refine(
    data => {
      const hasAccounts = data.accounts.length > 0;
      const hasKeywords = data.keywords.length > 0;

      return hasAccounts || hasKeywords;
    },
    {
      message: 'At least one account or keyword is required',
      path: ['keywords'],
    }
  );

export type AgentSettingsFormSchema = z.infer<typeof agentSettingsFormSchema>;
export default agentSettingsFormSchema;
