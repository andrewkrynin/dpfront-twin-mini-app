'use client';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@dpfront/ui';
import {
  BarChart3,
  Bell,
  Bot,
  Coins,
  CreditCard,
  Crown,
  Home,
  LogOut,
  Menu,
  Settings, // 👈 добавлено (на будущее для предупреждений)
  UserCircle,
  X
} from 'lucide-react';

import { type ReactNode, useEffect, useState } from 'react';

import { usePathname, useRouter } from 'next/navigation';

import AddAgentButton from '@/features/agent/components/AddAgentButton';
import MultiAgentWidget from '@/features/agent/components/MultiAgentWidget';
import { useUserStore } from '@/hooks/useUserStore';

import SettingsDialog from './settings/Dialog';
import ProfileSettings from './settings/ProfileSettings';

interface AppLayoutProps {
  children: ReactNode;
}

const navItems = [
  {
    path: '/dashboard',
    icon: Home,
    label: 'Dashboard',
    children: [{ path: '/scheduled-posts', icon: BarChart3, label: 'Scheduled Posts' }],
  },
];

function formatPoints(n: number | string | undefined) {
  if (!n) return '0';
  n = Number(n);

  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}m`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n % 1_000 ? 1 : 0)}k`;
  return `${n}`;
}

function formatNumber(n: number | string | undefined): string {
  if (!n) return '0';
  n = Number(n);

  const locale =
    typeof navigator !== 'undefined'
      ? navigator.languages?.[0] || navigator.language
      : Intl.NumberFormat().resolvedOptions().locale || 'en-US';

  return new Intl.NumberFormat(locale).format(n);
}

const AppLayout = ({ children }: AppLayoutProps) => {
  const pathname = usePathname();
  const { logout } = useUserStore();
  const router = useRouter();
  const user = useUserStore(state => state.user);
  const [isAddAgentOpen, setIsAddAgentOpen] = useState(false);

  // State
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setIsSidebarCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Modal states
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleOpenBilling = () => {
    router.push('/billing');
  };

  const isActive = (path: string) => pathname === path;

  const handleAddAgent = () => {
    setIsAddAgentOpen(true);
  };

  return (
    <div className="h-screen w-full max-w-[1440px] mx-auto bg-background flex flex-col overflow-hidden">
      <header className="h-16 p-4 border-b border-border flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          >
            {isSidebarCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </Button>

          <div
            className="flex items-center gap-3 hover:cursor-pointer"
            onClick={() => router.push('/dashboard')}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              X Agent
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="relative bg-transparent">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="p-4">
                <h3 className="font-medium mb-2">Notifications</h3>
                <p className="text-sm text-muted-foreground">No new notifications</p>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-4 hover:cursor-pointer hover:bg-secondary rounded-full p-2 transition-colors">
                <div className="flex items-center gap-2 text-sm justify-center">
                  <div className="flex items-center gap-2">
                    <Avatar>
                      <AvatarImage src={user?.avatar ?? 'https://github.com/shadcn.png'} />
                      <AvatarFallback>
                        <UserCircle className="w-5 h-5" />
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 p-2">
              <DropdownMenuItem
                className="flex items-center gap-3 p-3 cursor-pointer"
                onClick={() => setIsProfileModalOpen(true)}
              >
                <UserCircle className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {user?.email ?? 'levkasanek@gmail.com'}
                </span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="flex items-center gap-3 p-3 cursor-pointer"
                onClick={handleOpenBilling}
              >
                <Crown className="w-4 h-4" />
                <span>Update plan</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center gap-3 p-3 cursor-pointer"
                onClick={() => setIsSettingsModalOpen(true)}
              >
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              {/* <DropdownMenuItem
                className="flex items-center justify-between gap-3 p-3 cursor-pointer"
                onClick={() => setIsHelpModalOpen(true)}
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-4 h-4" />
                  <span>Help</span>
                </div>
                <ChevronRight className="w-4 h-4" />
              </DropdownMenuItem> */}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="flex items-center gap-3 p-3 cursor-pointer text-red-600 hover:text-red-700"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="flex flex-1 min-h-0 relative" style={{ flexGrow: 1 }}>
        {/* Left Sidebar */}
        <div
          className={`${isMobile
            ? isSidebarCollapsed
              ? 'w-0 -translate-x-full'
              : 'w-64 translate-x-0 absolute z-50 bg-background shadow-xl'
            : isSidebarCollapsed
              ? 'w-12'
              : 'w-64'
            } border-r border-border flex flex-col h-full transition-all duration-300 flex-shrink-0`}
        >
          {/* Sidebar Content - Only show when not collapsed or on mobile overlay */}
          {(!isSidebarCollapsed || (isMobile && !isSidebarCollapsed)) && (
            <>
              <div className="flex flex-end align-end justify-end flex-col gap-4 p-4">
                <MultiAgentWidget />
                <AddAgentButton />
              </div>
              <div className="flex flex-col gap-4 p-4 flex-1"></div>
              <div className="p-4 border-t border-border flex flex-col gap-4">
                <div className="flex items-center justify-between rounded-xl border border-border px-3 py-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Coins className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Points</span>
                  </div>
                  <span className="font-medium tabular-nums">{formatNumber(user?.points)}</span>
                </div>

                {/* View Plans */}
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full h-16 bg-transparent"
                  onClick={handleOpenBilling}
                >
                  <div className="flex flex-col w-full p-2 items-center justify-center gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 mr-1" />
                      <span className="font-medium">View Plans</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Expand your abilities</span>
                  </div>
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Main Content */}
        <div
          className={`flex-1 flex flex-col overflow-auto ${isMobile && !isSidebarCollapsed ? 'pointer-events-none' : ''}`}
        >
          {/* Mobile Overlay */}
          {isMobile && !isSidebarCollapsed && (
            <div
              className="absolute inset-0 bg-black/50 z-40"
              onClick={() => setIsSidebarCollapsed(true)}
            />
          )}
          <div
            className={`relative z-10 ${isMobile && !isSidebarCollapsed ? 'pointer-events-auto' : ''}`}
          >
            {children}
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      <Dialog open={isProfileModalOpen} onOpenChange={setIsProfileModalOpen}>
        <DialogContent>
          <ProfileSettings />
        </DialogContent>
      </Dialog>

      {/* Plan Modal */}
      <Dialog open={isPlanModalOpen} onOpenChange={setIsPlanModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update plan</DialogTitle>
            <DialogDescription>
              Select the appropriate plan to expand your abilities
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <p>Here will be information about available subscription plans.</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Modal */}
      <Dialog open={isSettingsModalOpen} onOpenChange={setIsSettingsModalOpen}>
        <SettingsDialog />
      </Dialog>

      {/* Help Modal */}
      {/* <Dialog open={isHelpModalOpen} onOpenChange={setIsHelpModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Help</DialogTitle>
            <DialogDescription>Help and support</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <p>Here will be help and support information.</p>
          </div>
        </DialogContent>
      </Dialog> */}
    </div>
  );
};

export default AppLayout;
