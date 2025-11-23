import { Clock } from 'lucide-react';
import SidebarWidget from './SidebarWidget';

const BestTimeWidget = () => {
  return (
    <SidebarWidget 
      title="Best Performing Hour" 
      icon={<Clock className="w-5 h-5 text-primary" />}
    >
      <div className="text-center">
        <div className="text-2xl font-bold text-primary mb-1">2-3 PM</div>
        <div className="text-sm text-muted-foreground mb-2">Peak engagement time</div>
        <div className="text-xs text-green-400">+24% better performance</div>
      </div>
    </SidebarWidget>
  );
};

export default BestTimeWidget;
