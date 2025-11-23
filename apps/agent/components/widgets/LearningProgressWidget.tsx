import { Progress } from '@dpfront/ui';
import { Brain } from 'lucide-react';
import SidebarWidget from './SidebarWidget';

const LearningProgressWidget = () => {
  return (
    <SidebarWidget 
      title="Learning Progress" 
      icon={<Brain className="w-5 h-5 text-primary" />}
    >
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">AI Training</span>
          <span className="font-medium">87%</span>
        </div>
        <Progress value={87} className="h-2" />
        <div className="text-xs text-muted-foreground">
          Learning from your engagement patterns and content preferences
        </div>
      </div>
    </SidebarWidget>
  );
};

export default LearningProgressWidget;
