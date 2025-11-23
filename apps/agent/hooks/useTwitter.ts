'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { ApiClient } from '@dpfront/core/api';
import { vaultService } from '@dpfront/core/services';

// Define types
interface TwitterCallbackParams {
  code: string;
  state: string;
}

interface TwitterCallbackResponse {
  success: boolean;
}

interface TwitterCallbackRequest {
  code: string;
  state: string;
}

export const useTwitter = () => {
  const [error, setError] = useState<string | null>(null);
  const [twitterCallbackResult, setTwitterCallbackResult] = useState<TwitterCallbackResponse | null>(null);

  const twitterCallbackMutation = useMutation({
    mutationFn: ({ code, state }: { code: string; state: string }) =>
      vaultService.twitter.callback({ code, state }),
    retry: false,
    onSuccess: (data: any) => {
      // Ensure we're setting the full response data
      setTwitterCallbackResult(data);
      console.log('Twitter callback successful:', data);
    },
    onError: (error: any) => {
      setError(error.response?.data?.message || 'Failed to process Twitter callback');
      console.error('Twitter callback error:', error);
    },
  });

  const processTwitterCallback = ({ code, state }: TwitterCallbackParams) => {
    if (twitterCallbackMutation.isPending) return;
    twitterCallbackMutation.mutate({ code, state });
  };

  return {
    processTwitterCallback,
    isProcessingTwitterCallback: twitterCallbackMutation.isPending,
    twitterCallbackResult,
    error,
  };
};
