'use client';

import { Card } from '@dpfront/ui/components/card';
import { Label } from '@dpfront/ui/components/label';
import { Switch } from '@dpfront/ui/components/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@dpfront/ui/components/tabs';
import { Bell, Mail, Smartphone } from 'lucide-react';

import { useState } from 'react';

import AppLayout from '@/components/AppLayout';
import PricingTab from '@/components/settings/PricingTab';

const AgentSettings = () => {
  // Notification settings
  const [notifications, setNotifications] = useState({
    general: true,
    doNotDisturb: false,
    pushMobile: false,
    pushEmail: false,
  });

  return (
    <AppLayout>
      <div className="flex-1 overflow-auto">
        <div className="flex-1 p-6 overflow-auto">
          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
            </TabsList>

            {/* Pricing Tab */}
            <TabsContent value="pricing" className="space-y-6">
              <PricingTab />
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">Notification</h2>
                  <p className="text-sm text-muted-foreground">
                    Your personal email settings - does not affect settings for other contributors.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* General Notifications */}
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <Label className="text-sm font-medium">Notification</Label>
                      </div>
                    </div>
                    <Switch
                      checked={notifications.general}
                      onCheckedChange={checked =>
                        setNotifications({ ...notifications, general: checked })
                      }
                    />
                  </div>

                  {/* Do Not Disturb */}
                  <div className="flex items-center justify-between py-3">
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

                  {/* Push Notifications */}
                  <div className="border-t pt-4">
                    <h3 className="text-sm font-medium mb-4">Push notification</h3>

                    <div className="space-y-4">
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
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AppLayout>
  );
};

export default AgentSettings;
