import { Badge, Card, Skeleton } from '@dpfront/ui';
import { log } from 'console';
import { Clock, Flame, Hash } from 'lucide-react';

import { useMemo } from 'react';

export interface TrendCardProps {
  trend: {
    id: string;
    hashtag: string;
    text: string;
    keywords: string[];
    relevanceLevel: 'high' | 'medium' | 'low';
    timeRange: string;
    posts: string;
    growth: string;
    // Additional fields from new API
    trend_name?: string;
    description?: string;
    why_its_working?: string;
    timeliness_score?: number;
    virality_potential?: number;
    posts_from_timeline?: string;
  };
  isSelected: boolean;
  onSelect: () => void;
}

const getRelevanceColor = (level: string) => {
  switch (level) {
    case 'high':
      return 'bg-red-500/20 text-red-400 border-red-500/30';
    case 'medium':
      return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
    case 'low':
      return 'bg-green-500/20 text-green-400 border-green-500/30';
    default:
      return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  }
};

const TrendCard = ({ trend, isSelected, onSelect }: TrendCardProps) => {
  const randomPosts = useMemo(() => Math.floor(Math.random() * 1000), [trend.id]);

  return (
    <Card
      className={`bg-card border border-border/50 rounded-xl shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-200 p-4 cursor-pointer ${
        isSelected ? 'border-primary/50 bg-primary/5' : ''
      }`}
      onClick={onSelect}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between relative">
          <div className="flex items-center gap-2">
            <span className="font-semibold">{trend.trend_name || trend.hashtag}</span>
          </div>
          <Badge className={getRelevanceColor(trend.relevanceLevel) + ' align-start'}>
            <Flame className="w-3 h-3 mr-1" />
            {trend.relevanceLevel}
          </Badge>
        </div>

        {/* Description or Text */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{trend.text}</span>
          </div>
        </div>

        {/* Keywords */}
        <div className="flex flex-wrap gap-1">
          {trend.keywords.map((keyword, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {keyword}
            </Badge>
          ))}
        </div>

        {/* Time and Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{trend.timeRange}</span>
          </div>
          <div className="flex items-center gap-3">
            <span>{randomPosts} posts</span>
            <span className="text-green-400">{trend.growth}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export const TrendCardSkeleton = () => {
  return (
    <div className="flex flex-col space-y-3 w-full">
      <Skeleton className="h-[125px] w-full rounded-xl bg-muted" />
    </div>
  );
};

export default TrendCard;
