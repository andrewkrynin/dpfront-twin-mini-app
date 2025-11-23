'use client';

import { agentService } from '@dpfront/core/services';
import { Button } from '@dpfront/ui';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@dpfront/ui/components/tabs';
import { useQuery } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, MessageSquare, RefreshCw, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

import { useEffect, useRef, useState } from 'react';

import AppLayout from '@/components/AppLayout';
import TrendCard, { TrendCardProps, TrendCardSkeleton } from '@/components/dashboard/TrendCard';
import TweetCard from '@/components/dashboard/TweetCard';
import AudienceGrowthWidget from '@/components/widgets/AudienceGrowthWidget';
import BestTimeWidget from '@/components/widgets/BestTimeWidget';
import RateLimitWidget from '@/components/widgets/RateLimitWidget';
import ScheduledPostsWidget from '@/components/widgets/ScheduledPostsWidget';
import { useAgentsStore } from '@/features/agent';
import { RepliesTab } from '@/features/dashboard/components/Replies';
import { useEditMode, useVariants } from '@/hooks/useDashboard';
import keywordService from '@/services/keyword-service';

type Trend = {
  trend_name: string;
  description: string;
  why_its_working: string;
  timeliness_score: number;
  virality_potential: number;
  posts_from_timeline: string;
  text: string;
  keywords?: string[];
  hashtag?: string;
};

const mapToTrend = (trend: Trend, idx: number): TrendCardProps['trend'] => ({
  id: `trend-${idx}`,
  hashtag: trend.hashtag || '',
  text: trend.text,
  keywords: trend.keywords || [],
  relevanceLevel: 'high',
  timeRange: '24h',
  posts: '100',
  growth: '10%',
  // New API fields
  trend_name: trend.trend_name,
  description: trend.description,
  why_its_working: trend.why_its_working,
  timeliness_score: trend.timeliness_score,
  virality_potential: trend.virality_potential,
  posts_from_timeline: trend.posts_from_timeline,
});

const Dashboard = () => {
  const { activeAgentId, getActiveAgent } = useAgentsStore();
  const tweetBlockRef = useRef<HTMLDivElement | null>(null);
  const replyBlockRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -280, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 280, behavior: 'smooth' });
    }
  };

  const [selectedTrend, setSelectedTrend] = useState<string | null>(null);
  const [selectedReplyTweet, setSelectedReplyTweet] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'trending' | 'replies'>('trending');
  const [isGenerating] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [pendingPostId, setPendingPostId] = useState<string | null>(null);

  const variants = useVariants();
  const editMode = useEditMode();

  async function processTrendsWithKeywords(trends: Trend[]): Promise<Trend[]> {
    return Promise.all(
      trends.map(async (trend: Trend) => {
        if (trend.text) {
          try {
            const res = await keywordService.extractKeywords(trend.text);
            const keywords = res.keywords.map((k: { keyword: string; score: number }) => k.keyword);
            return { ...trend, keywords, hashtag: res.hashtag };
          } catch (error) {
            return { ...trend, keywords: [], hashtag: '' };
          }
        }
        return trend;
      })
    );
  }

  const {
    data: agentTrends,
    isLoading: isTrendsLoading,
    refetch: refetchTrends,
  } = useQuery({
    queryKey: ['agentTrendsWithKeywords', activeAgentId],
    queryFn: async ({ queryKey }) => {
      const [, agentId] = queryKey as ['agentTrendsWithKeywords', string];
      const data = await agentService.getAgentTrends(agentId);
      if (data?.trends) {
        const trendsWithKeywords = await processTrendsWithKeywords(data.trends);
        return { ...data, trends: trendsWithKeywords };
      }
      return data;
    },
    retry: false,
    staleTime: Infinity,
    enabled: !!activeAgentId,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
  });

  useEffect(() => {
    if (selectedTrend) {
      const trend = agentTrends?.trends.find(t => t.text === selectedTrend);
      if (trend) {
        variants.loadVariants(trend.text, { source: 'twitter' });
      }
    } else {
      variants.reset();
      editMode.cancelEdit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTrend]);

  const generateNewTweets = async () => {};

  const doPost = async (replyToId?: string) => {
    if (!activeAgentId) return;

    const selectedVariant = variants.selectedVariant;

    if (selectedVariant) {
      setIsPosting(true);
      const text = editMode.isEditing ? editMode.editText : selectedVariant.text;

      try {
        const response = replyToId
          ? await agentService.postTwitter(activeAgentId, text, { reply_to: replyToId })
          : await agentService.postTwitter(activeAgentId, text);

        if (response) {
          toast.success(replyToId ? 'Reply posted successfully' : 'Tweet posted successfully');
          if (replyToId) {
            setSelectedReplyTweet(null);
          } else {
            setSelectedTrend(null);
          }
        } else {
          toast.error('Failed to post tweet');
        }
      } catch (error) {
        console.error('Error posting tweet:', error);
        toast.error('Failed to post tweet. Please try again.');
      } finally {
        setIsPosting(false);
      }
    }
  };

  const handlePostTweet = (tweetId: string) => {
    if (variants.selectedVariant && variants.selectedVariant.id === tweetId) {
      doPost();
    } else {
      // Найти индекс твита по id и выделить
      const idx = variants.variants.findIndex(v => v.id === tweetId);
      if (idx !== -1) {
        variants.selectVariant(idx);
        setPendingPostId(tweetId);
      }
    }
  };

  useEffect(() => {
    if (
      pendingPostId &&
      variants.selectedVariant &&
      variants.selectedVariant.id === pendingPostId
    ) {
      doPost();
      setPendingPostId(null);
    }
  }, [pendingPostId, variants.selectedVariant]);

  const handleEdit = (idx: number) => {
    setEditingIdx(idx);
    setEditingText(variants.variants[idx]?.text || '');
  };
  const handleEditTextChange = (text: string) => {
    setEditingText(text);
  };
  const handleSaveEdit = (idx: number) => {
    variants.updateVariant(idx, editingText);
    setEditingIdx(null);
    setEditingText('');
  };
  const handleCancelEdit = () => {
    setEditingIdx(null);
    setEditingText('');
  };

  const handleSelectTrend = (trendText: string) => {
    setSelectedTrend(prev => (prev === trendText ? null : trendText));
  };

  useEffect(() => {
    if (pendingPostId) {
      doPost(selectedReplyTweet || undefined);
      setPendingPostId(null);
    }
  }, [pendingPostId]);

  useEffect(() => {
    if (selectedTrend && tweetBlockRef.current) {
      tweetBlockRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedTrend, tweetBlockRef.current]);

  useEffect(() => {
    if (selectedReplyTweet && replyBlockRef.current) {
      replyBlockRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedReplyTweet, replyBlockRef.current]);

  useEffect(() => {
    if (!activeAgentId) return;

    if (!agentTrends) {
      refetchTrends();
    }
  }, [activeAgentId, agentTrends]);

  // Check if current active agent should show loader (creating, collecting statuses)
  const activeAgent = getActiveAgent();
  const shouldShowLoader = activeAgent && ['creating', 'collecting'].includes(activeAgent.status);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render until mounted to prevent hydration issues
  if (!mounted) {
    return (
      <AppLayout>
        <div className="flex-1 flex h-full flex-col lg:flex-row">
          <div className="flex-1 p-4 sm:p-6 overflow-auto min-w-0">
            <div className="max-w-4xl w-full">
              <div className="text-center py-12 text-muted-foreground">
                <div className="animate-pulse space-y-4">
                  <div className="h-6 bg-gray-200 rounded w-1/4 mx-auto"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (shouldShowLoader) {
    return (
      <AppLayout>
        <div className="flex-1 flex items-center justify-center min-h-screen">
          <div className="text-center space-y-6">
            <div className="w-32 h-32 mx-auto relative">
              <div className="absolute inset-0 rounded-full border-4 border-muted"></div>
              <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
              <div className="absolute inset-4 rounded-full border-2 border-primary/30"></div>
              <div className="absolute inset-6 rounded-full border-2 border-primary/20"></div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Creating Your Agent</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                We're setting up your AI agent. This process usually takes a few minutes.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex-1 flex h-full flex-col lg:flex-row">
        {/* Main Content Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-auto min-w-0">
          <div className="max-w-4xl w-full">
            {/* Main Content Tabs */}
            {!activeAgentId ? (
              <div className="text-center py-12 text-muted-foreground">
                <h2 className="text-xl font-bold mb-1">No active agent</h2>
                <p className="text-muted-foreground">Please select an agent to continue</p>
              </div>
            ) : (
              <>
                <Tabs
                  value={activeTab}
                  onValueChange={value => setActiveTab(value as 'trending' | 'replies')}
                  className="w-full"
                >
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="trending" className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Trending Now
                    </TabsTrigger>
                    <TabsTrigger value="replies" className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Reply Suggestions
                    </TabsTrigger>
                  </TabsList>

                  {/* Trending Content */}
                  <TabsContent value="trending" className="space-y-4 sm:space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-0">
                      <div>
                        <h2 className="text-lg sm:text-xl font-bold mb-1">Trending Topics</h2>
                        <p className="text-sm sm:text-base text-muted-foreground">
                          Select a trend to generate relevant content
                        </p>
                      </div>
                      {/* <Button
                        onClick={generateNewTweets}
                        disabled={isGenerating}
                        size="sm"
                        variant="outline"
                      >
                        {isGenerating ? (
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <RefreshCw className="w-4 h-4 mr-2" />
                        )}
                        Refresh Trends
                      </Button> */}
                    </div>

                    <div className="relative mb-8">
                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm shadow-lg hover:bg-background hidden sm:flex"
                        onClick={scrollLeft}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>

                      <Button
                        variant="outline"
                        size="icon"
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm shadow-lg hover:bg-background hidden sm:flex"
                        onClick={scrollRight}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>

                      <div
                        ref={scrollRef}
                        className="flex gap-3 overflow-x-auto scroll-smooth pb-4 px-2 sm:px-12 scrollbar-hide touch-pan-x"
                        style={{
                          scrollbarWidth: 'none',
                          msOverflowStyle: 'none',
                          WebkitOverflowScrolling: 'touch',
                        }}
                      >
                        {isTrendsLoading ? (
                          <div className="flex gap-3 w-full h-full">
                            {Array.from({ length: 4 }).map((_, idx) => (
                              <TrendCardSkeleton key={idx} />
                            ))}
                          </div>
                        ) : (
                          agentTrends?.trends.map((trend, idx) => (
                            <div key={trend.text} className="flex-shrink-0 w-56 sm:w-64">
                              <TrendCard
                                key={trend.text}
                                trend={mapToTrend(trend, idx + 1)}
                                isSelected={selectedTrend === trend.text}
                                onSelect={() => handleSelectTrend(trend.text)}
                              />
                            </div>
                          ))
                        )}
                      </div>

                      {/* Gradient Fade Indicators */}
                      <div className="absolute left-0 top-0 bottom-0 w-2 sm:w-12 bg-gradient-to-r from-background to-transparent pointer-events-none z-5" />
                      <div className="absolute right-0 top-0 bottom-0 w-2 sm:w-12 bg-gradient-to-l from-background to-transparent pointer-events-none z-5" />
                    </div>

                    {/* Generated Tweet Suggestions */}
                    {selectedTrend && (
                      <>
                        <div className="space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-0">
                            <div>
                              <h3 className="text-base sm:text-lg font-semibold mb-1">
                                Content Suggestions
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                Based on{' '}
                                {agentTrends?.trends.find(t => t.text === selectedTrend)?.text}{' '}
                                trend
                              </p>
                            </div>
                            <Button
                              onClick={generateNewTweets}
                              disabled={isGenerating}
                              size="sm"
                              className="h-10 px-4"
                            >
                              {isGenerating ? (
                                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                              ) : (
                                <Sparkles className="w-4 h-4 mr-2" />
                              )}
                              <span className="hidden sm:inline">Generate New</span>
                              <span className="sm:hidden">New</span>
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {variants.isLoading ? (
                              Array.from({ length: 4 }).map((_, idx) => (
                                <TrendCardSkeleton key={idx} />
                              ))
                            ) : variants.variants.length === 0 ? (
                              <div className="col-span-2 text-center text-muted-foreground">
                                No variants to display
                              </div>
                            ) : (
                              <>
                                {variants.mappedTweets.map((tweet, idx) => (
                                  <TweetCard
                                    key={tweet.id}
                                    tweet={tweet}
                                    isSelected={variants.selectedIndex === idx}
                                    onSelect={() => variants.selectVariant(idx)}
                                    onPost={() => handlePostTweet(tweet.id)}
                                    isPosting={isPosting}
                                    onEdit={() => handleEdit(idx)}
                                    isEditing={editingIdx === idx}
                                    editText={editingIdx === idx ? editingText : tweet.content}
                                    onEditTextChange={handleEditTextChange}
                                    onSaveEdit={() => handleSaveEdit(idx)}
                                    onCancelEdit={handleCancelEdit}
                                  />
                                ))}
                              </>
                            )}
                          </div>
                        </div>
                        <div ref={tweetBlockRef}></div>
                      </>
                    )}
                  </TabsContent>

                  {/* Reply Suggestions */}
                  <TabsContent value="replies" className="space-y-4 sm:space-y-6">
                    <RepliesTab />
                  </TabsContent>
                </Tabs>
              </>
            )}
          </div>
        </div>

        {/* Right Sidebar with Widgets - Hidden on mobile */}
        <div className="hidden lg:block w-80 border-l border-border p-4 bg-card/10 overflow-y-auto">
          <div className="space-y-4">
            <BestTimeWidget />
            <RateLimitWidget />
            <AudienceGrowthWidget />
            <ScheduledPostsWidget />
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
