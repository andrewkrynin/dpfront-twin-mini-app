'use client';

import { ConnectionStatus } from '@dpfront/core/types';
import { Web3Provider } from '@dpfront/core/web3/provider';
import { Toaster } from 'sonner';

import * as React from 'react';
import { useEffect, useState } from 'react';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { usePathname, useRouter } from 'next/navigation';

import { UserInitializer } from '@/features/home/components/auth';
import { useUserStore } from '@/hooks/useUserStore';

export function Providers({
  children,
  cookies,
}: {
  children: React.ReactNode;
  cookies: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useUserStore(state => state.user);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (!user) return;

    const isTwitterConnected = [ConnectionStatus.CONNECTED, ConnectionStatus.PROCESSED].includes(
      user.twitterConnectionStatus
    );
    const isMainPage = pathname.includes('/main');

    if (isTwitterConnected && isMainPage) {
      setIsRedirecting(true);
      router.push('/dashboard');
    }
  }, [user, pathname, router]);

  // Reset redirecting state when pathname changes (redirect completed)
  useEffect(() => {
    if (isRedirecting && !pathname.includes('/main')) {
      setIsRedirecting(false);
    }
  }, [pathname, isRedirecting]);

  // Show loading spinner when on main page and user is authenticated
  if (isRedirecting && pathname.includes('/main') && user) {
    return (
      <NextThemesProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
        enableColorScheme
      >
        <Web3Provider cookies={cookies}>
          <UserInitializer />
          <Toaster position="top-right" richColors theme="dark" />
          <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="text-muted-foreground text-sm">Redirecting...</p>
            </div>
          </div>
        </Web3Provider>
      </NextThemesProvider>
    );
  }

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
      enableColorScheme
    >
      <Web3Provider cookies={cookies}>
        <UserInitializer />
        <Toaster position="top-right" richColors theme="dark" />
        {children}
      </Web3Provider>
    </NextThemesProvider>
  );
}
