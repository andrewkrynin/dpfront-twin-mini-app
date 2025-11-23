'use client';

import { Button } from '@dpfront/ui';

import { useEffect } from 'react';

import { useUserStore } from '@/hooks';
import { authService } from '@dpfront/core/services';
import { useRouter, useSearchParams } from 'next/navigation';


export default function GoogleAuthCallback() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { initUser } = useUserStore();

    useEffect(() => {
        const handleGoogleAuth = async () => {
            const code = searchParams.get('code');
            console.log('code', code);
            if (code) {
                const response = await authService.googleAuth(code);
                if (response.accessToken) {
                    await initUser();
                    router.push('/');
                }
            }
        };

        handleGoogleAuth();
    }, [searchParams, router]);

    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="text-muted-foreground text-sm">Processing...</p>
            </div>
        </div>
    );
}
