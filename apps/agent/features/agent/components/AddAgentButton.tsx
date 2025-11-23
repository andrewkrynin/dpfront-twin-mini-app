'use client';

import { Button } from '@dpfront/ui';
import { Plus } from 'lucide-react';

export default function AddAgentButton() {
  const handleXLogin = async () => {
    try {
      window.location.href =
        '/api/v2/auth/twitter/init?callback_url=' +
        encodeURIComponent(window.location.origin + '/twitter-callback');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Button
      onClick={handleXLogin}
      size="lg"
      variant="ghost"
      className="flex items-center gap-2 p-2 cursor-pointer hover:bg-transparent hover:text-[white]"
    >
      <Plus className="w-4 h-4" />
      <span>Add New Agent</span>
    </Button>
  );
}
