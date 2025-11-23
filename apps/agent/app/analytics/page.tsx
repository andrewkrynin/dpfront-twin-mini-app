'use client';

import AppLayout from '@/components/AppLayout';
import UserProfileCard from '@/components/dashboard/UserProfileCard';
import LearningProgressWidget from '@/components/widgets/LearningProgressWidget';
import { useAgentsStore } from '@/features/agent';
import { Card } from '@dpfront/ui';
import { BarChart3, TrendingUp, Users, Clock } from 'lucide-react';

const Analytics = () => {
  const { getActiveAgent } = useAgentsStore();
  const activeAgent = getActiveAgent();

  if (!activeAgent) {
    return null;
  }

  return (
    <AppLayout>
      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Analytics</h1>
            <p className="text-muted-foreground">Track your AI agent's performance and engagement</p>
          </div>

          {/* User Profile */}
          <div className="mb-6">
            <UserProfileCard />
          </div>

          {/* Learning Progress Bar - Top of page */}
          <div className="mb-6">
            <LearningProgressWidget />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="card-glow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Tweets</p>
                  <p className="text-2xl font-bold">{activeAgent.tweet_count}</p>
                  <p className="text-xs text-green-400 mt-1">+12% this week</p>
                </div>
                <BarChart3 className="w-8 h-8 text-primary" />
              </div>
            </Card>

            <Card className="card-glow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Engagement Rate</p>
                  <p className="text-2xl font-bold">8.4%</p>
                  <p className="text-xs text-green-400 mt-1">+2.1% this week</p>
                </div>
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
            </Card>

            <Card className="card-glow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">New Followers</p>
                  <p className="text-2xl font-bold">89</p>
                  <p className="text-xs text-green-400 mt-1">+18% this week</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </Card>

            <Card className="card-glow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Time Saved</p>
                  <p className="text-2xl font-bold">12h</p>
                  <p className="text-xs text-muted-foreground mt-1">this week</p>
                </div>
                <Clock className="w-8 h-8 text-primary" />
              </div>
            </Card>
          </div>

          <Card className="card-glow p-6">
            <h2 className="text-xl font-semibold mb-4">Coming Soon</h2>
            <p className="text-muted-foreground">
              Detailed analytics dashboard with charts, engagement metrics, and performance insights.
            </p>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default Analytics;