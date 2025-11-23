import { Card } from '@dpfront/ui';

import { ReactNode } from 'react';

interface SidebarWidgetProps {
  title?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

const SidebarWidget = ({ title, icon, children, className = '' }: SidebarWidgetProps) => {
  return (
    <Card
      className={`bg-card border border-border/50 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-200 p-4 ${className}`}
    >
      {title && (
        <div className="flex items-center gap-2 mb-4">
          {icon}
          <h3 className="font-semibold text-sm">{title}</h3>
        </div>
      )}
      {children}
    </Card>
  );
};

export default SidebarWidget;
