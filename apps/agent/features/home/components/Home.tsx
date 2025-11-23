import { Dialog, DialogContent } from '@dpfront/ui';
import { useCallback, useState } from 'react';
import { Header, Hero, Stats } from '@/features/home';
import { LoginModal } from './auth';

export const Home = () => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [isWalletConnecting, setIsWalletConnecting] = useState(false);

  const handleLoginOpen = useCallback(() => {
    setLoginOpen(true);
  }, []);

  const handleLoginClose = useCallback((state: boolean) => {
    if (isWalletConnecting) return;
    setLoginOpen(state);
  }, [isWalletConnecting]);

  const handleInteractOutside = useCallback((e: Event) => {
    if (isWalletConnecting) e.preventDefault();
  }, [isWalletConnecting]);

  return (
    <div className="min-h-screen bg-[--background]">
      <Dialog open={loginOpen} onOpenChange={handleLoginClose}>
        <DialogContent
          className="max-w-md w-full p-0 bg-transparent border-none shadow-none"
          onInteractOutside={handleInteractOutside}
        >
          <LoginModal
            open={loginOpen}
            setOpen={setLoginOpen}
            setIsWalletConnecting={setIsWalletConnecting}
          />
        </DialogContent>
      </Dialog>

      <Header handleLoginOpen={handleLoginOpen} />
      <Hero />
      <Stats />
    </div>
  );
};
