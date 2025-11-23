import { useAgentReplies } from '@dpfront/core/hooks';
import { Badge, Button, Card } from '@dpfront/ui/index';
import { MessageSquare, RefreshCw, Send, Sparkles } from 'lucide-react';

import { useEffect, useRef, useState } from 'react';

import { TrendCardSkeleton } from '@/components/dashboard/TrendCard';
import TweetCard from '@/components/dashboard/TweetCard';
import { useAgentsStore } from '@/features/agent';
import { agentService } from '@dpfront/core/services';
import { toast } from 'sonner';
import { useEditMode, useVariants } from '@/hooks/useDashboard';

export const RepliesTab = () => {
    const [selectedReplyTweet, setSelectedReplyTweet] = useState<string | null>(null);
    const [isPosting, setIsPosting] = useState(false);
    const [pendingPostId, setPendingPostId] = useState<string | null>(null);
    const [editingIdx, setEditingIdx] = useState<number | null>(null);
    const [editingText, setEditingText] = useState<string>('');

    const replyBlockRef = useRef<HTMLDivElement | null>(null);

    const { activeAgentId } = useAgentsStore();
    const editMode = useEditMode();

    const {
        replies,
        isGettingReplies,
        error: repliesError,
        refetch: refetchReplies,
    } = useAgentReplies(activeAgentId || '');

    const replyVariants = useVariants();

    const handleSelectReplyTweet = (tweetId: string) => {
        setSelectedReplyTweet(prev => (prev === tweetId ? null : tweetId));
    };

    const doPost = async (replyToId?: string) => {
        if (!activeAgentId) return;

        const selectedVariant = replyVariants.selectedVariant;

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

    const handlePostReply = (tweetId: string) => {
        // tweetId на самом деле содержит текст твита, а не ID
        const variantIndex = replyVariants.variants.findIndex(v => v.text === tweetId);

        if (replyVariants.selectedVariant && replyVariants.selectedVariant.text === tweetId) {
            doPost(selectedReplyTweet || undefined);
        } else if (variantIndex !== -1) {
            replyVariants.selectVariant(variantIndex);
            setPendingPostId(tweetId);
        }
    };

    const handleEdit = (idx: number) => {
        setEditingIdx(idx);
        setEditingText(replyVariants.variants[idx]?.text || '');
    };
    const handleEditTextChange = (text: string) => {
        setEditingText(text);
    };
    const handleSaveEdit = (idx: number) => {
        replyVariants.updateVariant(idx, editingText);
        setEditingIdx(null);
        setEditingText('');
    };
    const handleCancelEdit = () => {
        setEditingIdx(null);
        setEditingText('');
    };

    useEffect(() => {
        if (!activeAgentId) return;

        if (!replies && !isGettingReplies) {
            refetchReplies();
        }
    }, [activeAgentId, replies, isGettingReplies]);

    useEffect(() => {
        if (selectedReplyTweet) {
            const tweet = replies?.tweets.find(t => t.id === selectedReplyTweet);
            if (tweet) {
                replyVariants.loadVariants(tweet.text, {
                    source: 'twitter',
                    replyToId: tweet.id,
                });
            }
        } else {
            replyVariants.reset();
        }
    }, [selectedReplyTweet, replies?.tweets]);

    useEffect(() => {
        if (
            pendingPostId &&
            replyVariants.selectedVariant &&
            replyVariants.selectedVariant.text === pendingPostId
        ) {
            doPost(selectedReplyTweet || undefined);
            setPendingPostId(null);
        }
    }, [pendingPostId, replyVariants.selectedVariant, selectedReplyTweet]);

    useEffect(() => {
        if (
            pendingPostId &&
            replyVariants.selectedVariant &&
            replyVariants.selectedVariant.text === pendingPostId
        ) {
            doPost(selectedReplyTweet || undefined);
            setPendingPostId(null);
        }
    }, [pendingPostId, replyVariants.selectedVariant, selectedReplyTweet]);


    return (
        <>
            <div>
                <h2 className="text-lg sm:text-xl font-bold mb-1">Reply Suggestions</h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                    Engage with trending conversations
                </p>
            </div>

            {isGettingReplies ? (
                <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, idx) => (
                        <Card key={idx} className="p-4 animate-pulse">
                            <div className="flex items-start space-x-3">
                                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : replies?.tweets && replies.tweets.length > 0 ? (
                <div className="space-y-4">
                    {replies.tweets.map(tweet => (
                        <div key={tweet.id}>
                            <Card
                                className={`p-4 hover:bg-card/50 transition-colors cursor-pointer ${selectedReplyTweet === tweet.id ? 'border-primary/50 bg-primary/5' : ''
                                    }`}
                                onClick={() => handleSelectReplyTweet(tweet.id)}
                            >
                                <div className="flex items-start space-x-3">
                                    <img
                                        src={tweet.user.profile_image_url}
                                        alt={tweet.user.name}
                                        className="w-12 h-12 rounded-full"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <span className="font-semibold text-sm">{tweet.user.name}</span>
                                            <span className="text-muted-foreground text-sm">@{tweet.user.username}</span>
                                            {tweet.user.is_identity_verified && (
                                                <Badge variant="secondary" className="text-xs">
                                                    Verified
                                                </Badge>
                                            )}
                                            <span className="text-muted-foreground text-xs">
                                                {new Date(tweet.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="text-sm mb-3 leading-relaxed">{tweet.text}</p>

                                        {tweet.media && tweet.media.length > 0 && (
                                            <div className="mb-3">
                                                {tweet.media.map(media => (
                                                    <div key={media.media_key} className="rounded-lg overflow-hidden">
                                                        {media.type === 'image' || media.type === 'photo' ? (
                                                            <img
                                                                src={media.url}
                                                                alt={media.alt_text || 'Tweet image'}
                                                                className="max-w-full h-auto rounded-lg"
                                                            />
                                                        ) : media.type === 'video' ? (
                                                            <video
                                                                src={media.url}
                                                                poster={media.preview_image_url}
                                                                controls
                                                                preload="metadata"
                                                                className="max-w-full h-auto rounded-lg"
                                                            >
                                                                Your browser does not support the video tag.
                                                            </video>
                                                        ) : null}
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4 text-muted-foreground text-xs">
                                                <span className="flex items-center space-x-1">
                                                    <MessageSquare className="w-4 h-4" />
                                                    <span>{tweet.public_metrics.reply_count}</span>
                                                </span>
                                                <span className="flex items-center space-x-1">
                                                    <RefreshCw className="w-4 h-4" />
                                                    <span>{tweet.public_metrics.retweet_count}</span>
                                                </span>
                                                <span className="flex items-center space-x-1">
                                                    <span>❤️</span>
                                                    <span>{tweet.public_metrics.like_count}</span>
                                                </span>
                                            </div>
                                            <Button size="sm" className="ml-auto h-9 px-3">
                                                <Send className="w-4 h-4 mr-1" />
                                                Reply
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            {/* Reply Variants - показываем сразу под выбранным твитом */}
                            {selectedReplyTweet === tweet.id && (
                                <div ref={replyBlockRef} className="mt-4 ml-4 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-semibold mb-1">Reply Suggestions</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Replying to @{tweet.user.username}
                                            </p>
                                        </div>
                                        <Button
                                            onClick={() => { }}
                                            disabled={replyVariants.isLoading}
                                            size="sm"
                                            className="h-10 px-4"
                                        >
                                            {replyVariants.isLoading ? (
                                                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                            ) : (
                                                <Sparkles className="w-4 h-4 mr-2" />
                                            )}
                                            <span className="hidden sm:inline">Generate New</span>
                                            <span className="sm:hidden">New</span>
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {replyVariants.isLoading ? (
                                            Array.from({ length: 4 }).map((_, idx) => <TrendCardSkeleton key={idx} />)
                                        ) : replyVariants.variants.length === 0 ? (
                                            <div className="col-span-2 text-center text-muted-foreground">
                                                No reply variants to display
                                            </div>
                                        ) : (
                                            <>
                                                {replyVariants.mappedTweets.map((replyTweet, idx) => (
                                                    <TweetCard
                                                        key={replyTweet.id}
                                                        tweet={replyTweet}
                                                        isSelected={replyVariants.selectedIndex === idx}
                                                        onSelect={() => replyVariants.selectVariant(idx)}
                                                        onPost={() => handlePostReply(replyTweet.id)}
                                                        isPosting={isPosting}
                                                        onEdit={() => handleEdit(idx)}
                                                        isEditing={editingIdx === idx}
                                                        editText={editingIdx === idx ? editingText : replyTweet.content}
                                                        onEditTextChange={handleEditTextChange}
                                                        onSaveEdit={() => handleSaveEdit(idx)}
                                                        onCancelEdit={handleCancelEdit}
                                                    />
                                                ))}
                                            </>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 text-muted-foreground">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <h3 className="text-lg font-medium mb-2">No tweets to reply to</h3>
                    <p className="text-sm">Check back later for new conversation opportunities</p>
                </div>
            )}
        </>
    );
};
