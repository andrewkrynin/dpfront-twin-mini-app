'use client';

import { Button } from '@dpfront/ui/components/button';
import { redirect } from 'next/navigation';

export default function HomePage() {
  redirect('/main');
} 