import { TrendingUp } from 'lucide-react';
import SidebarWidget from './SidebarWidget';

const AudienceGrowthWidget = () => {
  return (
    <SidebarWidget 
      title="Audience Growth" 
      icon={<TrendingUp className="w-5 h-5 text-primary" />}
    >
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">This Week</span>
          <span className="text-lg font-bold text-green-400">+156</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">This Month</span>
          <span className="text-lg font-bold text-blue-400">+542</span>
        </div>
        <div className="text-xs text-muted-foreground pt-2 border-t border-border/50">
          Growth rate: <span className="text-green-400">+12.3%</span> vs last month
        </div>
      </div>
    </SidebarWidget>
  );
};

export default AudienceGrowthWidget;