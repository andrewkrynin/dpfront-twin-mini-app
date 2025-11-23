import { useAgentsStore } from '@/features/agent';
import { Card, Avatar, AvatarImage, AvatarFallback } from '@dpfront/ui';
import { Users, Activity, TrendingUp } from 'lucide-react';

const UserProfileCard = () => {
  const { getActiveAgent } = useAgentsStore();
  const activeAgent = getActiveAgent();

  if (!activeAgent) {
    return null;
  }

  console.log('Avatar URL:', activeAgent.avatar);

  return (
    <Card className="bg-card border border-border/50 rounded-xl shadow-lg p-6">
      <div className="flex items-center gap-4 mb-4">
        <Avatar className="w-16 h-16">
          <AvatarImage
            src={activeAgent.avatar || '/placeholder.svg'}
            alt="Profile"
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
          />
          <AvatarFallback className="bg-primary/20 text-primary text-lg font-semibold">
            {activeAgent.name?.charAt(0) || 'A'}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1">
          <h3 className="font-semibold text-lg">{activeAgent.username}</h3>
          <p className="text-sm text-muted-foreground mb-2">
            {activeAgent.description}
          </p>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">{activeAgent?.followers_count}</span>
              <span className="text-muted-foreground">followers</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium">{activeAgent?.following_count}</span>
              <span className="text-muted-foreground">following</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-lg font-bold text-green-400">4.2%</span>
          </div>
          <span className="text-xs text-muted-foreground">Engagement</span>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-4 h-4 text-blue-400" />
            <span className="text-lg font-bold text-blue-400">+156</span>
          </div>
          <span className="text-xs text-muted-foreground">This Week</span>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-lg font-bold text-primary">94</span>
          </div>
          <span className="text-xs text-muted-foreground">Score</span>
        </div>
      </div>
    </Card>
  );
};

export default UserProfileCard;