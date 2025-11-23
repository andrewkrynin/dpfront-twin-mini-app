export * from './user.type';
export * from './doppelgangers.type';
export * from './agent-chat.types';

export interface TwitterAgent {
  id: string;
  name: string;
  description?: string;
  username: string;
  avatar?: string;
  isActive: boolean;
  aiTrainingProgress: number;
  status: 'active' | 'inactive' | 'training' | 'creating' | 'waiting' | 'collecting';
  createdAt: Date;
  lastActivity?: Date;
  followers_count?: number;
  following_count?: number;
  tweet_count?: number;
  listed_count?: number;
  metrics?: {
    followers: number;
    engagement: number;
    postsToday: number;
  };
  isCreating: boolean;
}
