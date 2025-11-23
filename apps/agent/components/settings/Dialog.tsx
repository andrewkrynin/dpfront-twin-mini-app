'use client';

import { Button } from '@dpfront/ui/components/button';
import { Card } from '@dpfront/ui/components/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@dpfront/ui/components/dialog';
import { Label } from '@dpfront/ui/components/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@dpfront/ui/components/select';
import { Switch } from '@dpfront/ui/components/switch';
import { Separator } from '@dpfront/ui/index';
import { Bell, Palette, Plug, Settings, Shield, User } from 'lucide-react';
import { BellIcon, Mail, Smartphone } from 'lucide-react';

import { useState } from 'react';
import { AccountSettings } from './AccountSettings';

const navigationItems = [
  // { id: 'general', label: 'General', icon: Settings, disabled: true },
  // { id: 'notifications', label: 'Notifications', icon: Bell },
  // { id: 'personalization', label: 'Personalization', icon: Palette, disabled: true },
  // { id: 'connectors', label: 'Connectors', icon: Plug, disabled: true },
  // { id: 'data-controls', label: 'Data Controls', icon: Shield, disabled: true },
  // { id: 'security', label: 'Security', icon: Shield, disabled: true },
  { id: 'account', label: 'Account', icon: User, disabled: false },
];

export default function SettingsDialog() {
  const [activeSection, setActiveSection] = useState('account');
  const [notifications, setNotifications] = useState({
    general: true,
    doNotDisturb: false,
    pushMobile: true,
    pushEmail: false,
  });

  const NotificationSettings = () => (
    <div className=" shadow-sm border-border/50">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-3 text-foreground">Notification</h2>
      </div>
      <Separator />
      <div className="space-y-8 gap-4 pt-4">
        {/* General Notifications */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BellIcon className="w-5 h-5 text-muted-foreground" />
            <div>
              <Label className="text-sm font-medium">Notification</Label>
            </div>
          </div>
          <Switch
            checked={notifications.general}
            onCheckedChange={checked => setNotifications({ ...notifications, general: checked })}
          />
        </div>

        {/* Do Not Disturb */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
              <span className="text-xs">🌙</span>
            </div>
            <div>
              <Label className="text-sm font-medium">Do not disturb</Label>
            </div>
          </div>
          <Switch
            checked={notifications.doNotDisturb}
            onCheckedChange={checked =>
              setNotifications({ ...notifications, doNotDisturb: checked })
            }
          />
        </div>

        <Separator />

        {/* Push Notifications */}
        <div className="">
          <h3 className="text-base font-medium mb-6 text-foreground">Push notification</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <Label className="text-sm font-medium">In App (mobile)</Label>
              </div>
              <Switch
                checked={notifications.pushMobile}
                onCheckedChange={checked =>
                  setNotifications({ ...notifications, pushMobile: checked })
                }
              />
            </div>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <Label className="text-sm font-medium">Email</Label>
              </div>
              <Switch
                checked={notifications.pushEmail}
                onCheckedChange={checked =>
                  setNotifications({ ...notifications, pushEmail: checked })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const GeneralSettings = () => (
    <div className="space-y-8 max-w-2xl">
      <div className="flex items-center justify-between py-4 border-b border-border/30">
        <Label className="text-sm font-medium">Тема</Label>
        <Select defaultValue="system">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="system">Система</SelectItem>
            <SelectItem value="light">Светлая</SelectItem>
            <SelectItem value="dark">Темная</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between py-4 border-b border-border/30">
        <Label className="text-sm font-medium">Язык</Label>
        <Select defaultValue="auto">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="auto">Автоматически определять</SelectItem>
            <SelectItem value="ru">Русский</SelectItem>
            <SelectItem value="en">English</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <Label className="text-sm font-medium">Разговорный язык</Label>
          <Select defaultValue="auto">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="auto">Автоматически определять</SelectItem>
              <SelectItem value="ru">Русский</SelectItem>
              <SelectItem value="en">English</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed mt-3 p-3 bg-muted/30 rounded-md">
          Для достижения наилучших результатов выберите язык, на котором вы в основном говорите.
          Если его нет в списке, он все равно может поддерживаться посредством автоматического
          определения.
        </p>
      </div>

      <div className="flex items-center justify-between py-4 border-b border-border/30">
        <div className="flex items-center gap-2">
          <Label className="text-sm font-medium">Голос</Label>
          <Button
            variant="outline"
            size="sm"
            className="h-7 px-3 text-xs hover:bg-primary/10 bg-transparent"
          >
            ▶ Воспроизвести
          </Button>
        </div>
        <Select defaultValue="juniper">
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="juniper">Juniper</SelectItem>
            <SelectItem value="breeze">Breeze</SelectItem>
            <SelectItem value="cove">Cove</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-between py-4 border-b border-border/30">
        <Label className="text-sm font-medium">Показывать последующие предложения в чатах</Label>
        <Switch defaultChecked />
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'general':
        return <GeneralSettings />;
      case 'notifications':
        return <NotificationSettings />;
      case 'account':
        return <AccountSettings />
      default:
        return (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            Раздел в разработке
          </div>
        );
    }
  };

  return (
    <DialogContent className="!w-[50vw] !max-w-[50vw] h-[70vh] p-0 overflow-hidden">
      <div className="flex h-full min-h-0">
        {/* Sidebar */}
        <div className="w-64 border-r bg-gradient-to-b from-muted/20 to-muted/40 p-6 flex-shrink-0">
          <DialogHeader className="mb-6 pr-8">
            <DialogTitle className="text-lg font-semibold">Settings</DialogTitle>
          </DialogHeader>
          <nav className="space-y-1">
            {navigationItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  disabled={item.disabled}
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm rounded-lg transition-all duration-200 text-left disabled:opacity-50 disabled:cursor-not-allowed ${activeSection === item.id
                    ? 'bg-background text-foreground shadow-md border border-border/50'
                    : 'text-muted-foreground hover:text-foreground hover:bg-background/50 hover:shadow-sm'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0 overflow-hidden">
          <div className="h-full overflow-y-auto">
            <div className="p-8 pr-12 max-w-4xl">{renderContent()}</div>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}
