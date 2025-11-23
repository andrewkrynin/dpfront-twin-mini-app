'use client';

import { useEffect } from 'react';
import { useUserStore } from '@/hooks';

export function UserInitializer() {
  const { initUser } = useUserStore();

  useEffect(() => {
    initUser();
  }, [initUser]);

  return null;
} 