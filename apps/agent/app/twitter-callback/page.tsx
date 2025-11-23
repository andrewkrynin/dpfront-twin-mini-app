'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTwitter } from '@/hooks/useTwitter';
import { useUserStore } from '@/hooks/useUserStore';
import { Loading } from '@dpfront/ui/components/loading';
import { authService } from '@dpfront/core/services';

export default function TwitterCallbackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { processTwitterCallback, twitterCallbackResult, isProcessingTwitterCallback } = useTwitter();
  const { initUser, user } = useUserStore();

  useEffect(() => {
    const handleTwitterCallback = async () => {
      const code = searchParams.get('code');
      const state = searchParams.get('state');

      if (!user && code && state) {
        await authService.xAuth(code, state);
        await initUser();
        router.push('/');
        return;
      }

      if (code && state) {
        processTwitterCallback({ code, state });
        router.push('/');
      }
    }

    handleTwitterCallback();
  }, []);

  return <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      <p className="text-muted-foreground text-sm">Processing...</p>
    </div>
  </div>;
}
