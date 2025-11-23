'use client';

import { authService } from '@dpfront/core/services';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

interface TwitterCallbackParams {
	code: string;
	state: string;
	redirectUri?: string;
}

interface TwitterCallbackResponse {
	success: boolean;
}

export const useTwitter = () => {
	const [error, setError] = useState<string | null>(null);
	const [twitterCallbackResult, setTwitterCallbackResult] = useState<TwitterCallbackResponse | null>(null);

	const twitterCallbackMutation = useMutation({
		mutationFn: ({ code, state, redirectUri }: { code: string; state: string; redirectUri?: string }) =>
			authService.xAuth(code, state, redirectUri),
		onSuccess: (data: any) => {
			setTwitterCallbackResult(data);
			console.log('Twitter callback successful:', data);
		},
		onError: (error: any) => {
			setError(error.response?.data?.message || 'Failed to process Twitter callback');
			console.error('Twitter callback error:', error);
		},
	});

	const processTwitterCallback = ({ code, state, redirectUri }: TwitterCallbackParams) => {
		twitterCallbackMutation.mutate({ code, state, redirectUri });
	};

	return {
		processTwitterCallback,
		isProcessingTwitterCallback: twitterCallbackMutation.isPending,
		twitterCallbackResult,
		error,
	};
};
