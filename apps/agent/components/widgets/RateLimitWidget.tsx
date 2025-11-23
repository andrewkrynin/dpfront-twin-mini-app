import { Badge, Button } from '@dpfront/ui';
import { Zap, AlertCircle } from 'lucide-react';
import SidebarWidget from './SidebarWidget';

const RateLimitWidget = () => {
  return (
    <SidebarWidget 
      title="Rate Limits" 
      icon={<Zap className="w-5 h-5 text-primary" />}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">API Calls</span>
          <Badge variant="outline" className="text-green-400 border-green-500/30">
            47/300
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Generations</span>
          <Badge variant="outline" className="text-orange-400 border-orange-500/30">
            23/50
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <AlertCircle className="w-3 h-3" />
          <span>Resets in 12 min</span>
        </div>
        <Button size="sm" variant="outline" className="w-full text-xs">
          Upgrade Plan
        </Button>
      </div>
    </SidebarWidget>
  );
};

export default RateLimitWidget;