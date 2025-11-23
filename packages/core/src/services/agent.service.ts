import { apiClient, ApiClient } from '@dpfront/core/api';
import { ApiResult } from '@dpfront/core/lib/api/types';
import type { TwitterAgent } from '@dpfront/core/types';
import { tokenUtils } from '@dpfront/core/utils/token';

export interface Tweet {
  id: string;
  content: string;
  engagement: {
    likes: number;
    retweets: number;
    replies: number;
  };
  timestamp: string;
  trend: string;
  confidence: number;
}

export interface TwitterUser {
  name: string;
  username: string;
  profile_image_url: string;
  id: string;
  created_at: string;
  followers_count: number;
  following_count: number;
  tweet_count: number;
  listed_count: number;
  public_metrics: {
    followers_count: number;
    following_count: number;
    tweet_count: number;
    listed_count: number;
  };
  description: string;
  connection_status: string;
  is_identity_verified: boolean;
  verified_type: string;
}

export interface TwitterMedia {
  type: 'image' | 'video' | 'photo';
  media_key: string;
  url: string;
  preview_image_url?: string;
  alt_text?: string;
  duration_ms?: number | null;
  variants?: any[] | null;
}

export interface TwitterTweet {
  user: TwitterUser;
  public_metrics: {
    reply_count: number;
    retweet_count: number;
    like_count: number;
    quote_count: number;
    bookmark_count: number;
    impression_count: number;
  };
  media: TwitterMedia[];
  text: string;
  id: string;
  created_at: string;
  conversation_id: string;
  edit_history_tweet_ids: string[];
  in_reply_to_user_id: string | null;
  referenced_tweets: any[] | null;
  author_id: string;
}

interface AgentTrendsResponse {
  trends: {
    trend_name: string;
    description: string;
    why_its_working: string;
    timeliness_score: number;
    virality_potential: number;
    posts_from_timeline: string;
    text: string;
  }[];
}

interface TextVariantsResponse {
  variants: string[];
}

export interface AgentRepliesResponse {
  tweets: TwitterTweet[];
}

// Server response interface
interface ServerAgentResponse {
  id: string;
  name: string;
  username: string;
  avatar: string;
  isActive: boolean;
  status: string;
  createdAt: string;
  lastActivity: string | null;
  settings: {
    trends: {
      intensity: number;
    };
    postingInterval: number;
    trendsLive: boolean;
    mimicAccounts: string[];
    keywords: string[];
    selectedPersonaOption: string;
    persona: {
      myAccountInfluence: number;
      copyStyleHandle: string;
      copyStyleIntensity: number;
      customPrompt: string;
    };
    backstory: string;
  };
}

interface ServerAgentsResponse {
  agents: ServerAgentResponse[];
}

class AgentService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async getAgents(): ApiResult<{ agents: TwitterAgent[] }> {
    try {
      const result = await this.apiClient.get<ServerAgentsResponse>(`/v2/agent/settings`);

      // Fetch Twitter user data for all agents in parallel
      const twitterUserPromises = result.agents.map(agent =>
        this.apiClient.get<TwitterUser>(`/v2/agent/user/twitter/${agent.id}`).catch(() => null)
      );

      const twitterUsers = await Promise.all(twitterUserPromises);

      // Map server response to UI interface with Twitter user data
      const mappedAgents: TwitterAgent[] = result.agents.map((agent, index) => {
        const twitterUser = twitterUsers[index];

        return {
          id: agent.id,
          name: agent.name,
          username: twitterUser?.username || '',
          avatar: twitterUser?.profile_image_url || agent.avatar || undefined,
          description: twitterUser?.description || '',
          isActive: agent.isActive,
          aiTrainingProgress: 0, // Default value, adjust as needed
          status: agent.status as
            | 'active'
            | 'inactive'
            | 'training'
            | 'creating'
            | 'waiting'
            | 'collecting',
          createdAt: new Date(agent.createdAt),
          lastActivity: agent.lastActivity ? new Date(agent.lastActivity) : undefined,
          followers_count: twitterUser?.followers_count || 0,
          following_count: twitterUser?.following_count || 0,
          tweet_count: twitterUser?.tweet_count || 0,
          listed_count: twitterUser?.listed_count || 0,
          metrics: {
            followers: twitterUser?.followers_count || 0,
            engagement: 0, // Calculate or fetch engagement data if available
            postsToday: 0, // Calculate or fetch posts today if available
          },
          isCreating: agent.status === 'creating',
        };
      });

      return { agents: mappedAgents };
    } catch (error) {
      return {
        agents: [],
      };
    }
  }

  async getAgentTrends(agentId: string): ApiResult<AgentTrendsResponse> {
    if (process.env.NODE_ENV === 'development') {
      return await Promise.resolve({
        trends: [
          {
            trend_name: 'Historical Innovations',
            description: 'Fascinating historical facts about innovation',
            why_its_working: 'People love surprising historical trivia',
            timeliness_score: 7,
            virality_potential: 8,
            posts_from_timeline: 'Recent discussions about historical innovations',
            text: 'Did you know that the East India Company made a fan 175 years ago during a time without electricity? History has some truly fascinating surprises!',
          },
          {
            trend_name: 'Social Media Evolution',
            description: 'Changes in social media platform monetization',
            why_its_working: 'Users are engaged with platform changes',
            timeliness_score: 9,
            virality_potential: 7,
            posts_from_timeline: 'Discussions about new ad pricing models',
            text: "It's interesting to see how social media platforms evolve. Charging based on ad size is a bold move! What are your thoughts on this new approach?",
          },
          {
            trend_name: 'Tech Growth Visualization',
            description: 'Data visualization of technology advancement',
            why_its_working: 'Visual content performs well on social media',
            timeliness_score: 6,
            virality_potential: 8,
            posts_from_timeline: 'Tech growth charts trending',
            text: "Saw an amazing chart today about tech growth over the years! It's incredible how far we've come in such a short time.",
          },
          {
            trend_name: 'Population Sustainability',
            description: 'Discussion about global population challenges',
            why_its_working: 'Climate and sustainability topics are trending',
            timeliness_score: 8,
            virality_potential: 6,
            posts_from_timeline: 'Population and sustainability discussions',
            text: 'The population issue is quite alarming. Countries need to find solutions to ensure a sustainable future. What are your thoughts on this trend?',
          },
        ],
      });
    }
    return this.apiClient.get<AgentTrendsResponse>(`/v2/agent/trends/${agentId}/twitter`);
  }

  async postTwitter(
    agentId: string,
    text: string,
    options?: { reply_to?: string }
  ): ApiResult<any> {
    return this.apiClient.post<any>(`/v2/agent/post/${agentId}/twitter`, { text, ...options });
  }

  async getTextVariants(
    text: string,
    options?: { source?: string; replyToId?: string }
  ): ApiResult<TextVariantsResponse> {
    if (process.env.NODE_ENV === 'development') {
      return Promise.resolve({
        variants: [
          "It's fascinating to observe the evolution of social media platforms. Charging based on ad size sets a new precedent! What do you think about this innovative approach?",
          "Isn't it just amazing how social media keeps changing? Now they're charging based on ad size? Bold strategy, Cotton! What's your take on this?",
          "Social media just keeps getting more interesting! Now they're going to charge us based on ad size? I can't decide if that's genius or just confusing. What do you think?",
          'The evolution of social media platforms is quite remarkable. Implementing a pricing model based on ad size is certainly a significant change. I invite you to share your perspective on this new strategy.',
        ],
      });
    }

    const body: any = { text, count: 4 };

    if (options?.source) {
      body.source = options.source;
    }

    if (options?.replyToId) {
      body.id = options.replyToId;
    }

    return this.apiClient.post<TextVariantsResponse>(`/v2/ai/text/variants`, body);
  }

  async getAgentReplies(agentId: string): ApiResult<AgentRepliesResponse> {
    return this.apiClient.get<AgentRepliesResponse>(`/v2/agent/replies/${agentId}`);
  }

  async createConversation(agentId: number): ApiResult<{ conversationId: string }> {
    return this.apiClient.post<{ conversationId: string }>(
      `/v2/agents/${agentId}/conversations`,
      {}
    );
  }

  async getConversations(agentId: number): ApiResult<{
    conversations: Array<{
      conversation_id: string;
      agent_actor_id: string;
      owner_actor_id: string;
      title: string;
    }>;
  }> {
    return this.apiClient.get(`/v2/agents/${agentId}/conversations`);
  }

  async getConversation(
    agentId: number,
    conversationId: string
  ): ApiResult<{
    conversationId: string;
    messages: Array<{
      role: 'user' | 'agent';
      content: string;
      timestamp: string;
      toolCalls?: Array<{
        toolName: string;
        description: string;
        result?: unknown;
        retrievedDocuments?: string[];
      }>;
    }>;
    createdAt: string;
    updatedAt: string;
  }> {
    const response = await this.apiClient.get<{
      conversation: {
        conversation_id: string;
        _store_date: string;
        turns: Array<
          | {
              UserMessage: {
                message_id: string;
                creation_date: string;
                message_content: Array<{ TextContent: { text: string } }>;
              };
            }
          | {
              AgentResponse: {
                message_id: string;
                creation_date: string;
                message_content: Array<{ TextContent: { text: string } }>;
                intermediate_steps?: Array<{
                  RetrievedRelevantDocuments?: {
                    relevant_document_ids: string[];
                  };
                }>;
              };
            }
        >;
      };
    }>(`/v2/agents/${agentId}/conversations/${conversationId}`);

    // Transform turns into messages format
    const messages = response.conversation.turns.map(turn => {
      if ('UserMessage' in turn) {
        return {
          role: 'user' as const,
          content: turn.UserMessage.message_content
            .map(c => ('TextContent' in c ? c.TextContent.text : ''))
            .join(''),
          timestamp: turn.UserMessage.creation_date,
        };
      } else {
        const agentResponse = turn.AgentResponse;
        return {
          role: 'agent' as const,
          content: agentResponse.message_content
            .map(c => ('TextContent' in c ? c.TextContent.text : ''))
            .join(''),
          timestamp: agentResponse.creation_date,
          toolCalls: agentResponse.intermediate_steps
            ?.filter(step => 'RetrievedRelevantDocuments' in step)
            .map(step => ({
              toolName: 'RetrievedRelevantDocuments',
              description: 'Retrieved relevant documents',
              retrievedDocuments: (step as any).RetrievedRelevantDocuments.relevant_document_ids,
            })),
        };
      }
    });

    return {
      conversationId: response.conversation.conversation_id,
      messages,
      createdAt: response.conversation._store_date,
      updatedAt: response.conversation._store_date,
    };
  }

  async createResponseStream(
    agentId: number,
    conversationId: string,
    userQuery: string,
    onEvent: (event: any) => void,
    onError?: (error: Error) => void,
    onComplete?: () => void
  ) {
    return this.apiClient.streamSSE(
      `/v2/agents/${agentId}/conversations/${conversationId}/response-stream`,
      { userQuery },
      { onEvent, onError, onComplete }
    );
  }
}

export const agentServiceDeprecated = new AgentService(apiClient);
