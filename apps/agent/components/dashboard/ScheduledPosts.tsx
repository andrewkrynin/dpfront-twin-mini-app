'use client';

import { Badge, Button, Card } from '@dpfront/ui';
import { Calendar, Send } from 'lucide-react';

import AppLayout from '../AppLayout';

export default function ScheduledPosts({ scheduledPosts }: { scheduledPosts: any[] }) {
  return (
    <AppLayout>
      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Scheduled Posts</h1>
            <p className="text-muted-foreground">Manage your upcoming content</p>
          </div>

          <div className="space-y-4">
            {scheduledPosts.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No scheduled posts</p>
              </div>
            )}
            {scheduledPosts.map(post => (
              <Card key={post.id} className="bg-card border border-border/50 rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <Badge
                    className={
                      post.status === 'ready'
                        ? 'bg-green-500/20 text-green-400 border-green-500/30'
                        : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                    }
                  >
                    {post.status}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{post.scheduledTime}</span>
                </div>
                <p className="text-sm mb-4">{post.content}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Edit
                  </Button>
                  <Button size="sm" variant="outline">
                    Reschedule
                  </Button>
                  <Button size="sm">
                    <Send className="w-4 h-4 mr-1" />
                    Post Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
