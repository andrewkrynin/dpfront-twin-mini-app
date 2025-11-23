'use client';

import { TwitterAgent } from '@dpfront/core/types';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Progress,
} from '@dpfront/ui/index';
import {
  Loader2,
  MoreHorizontal,
  Pause,
  Play,
  Settings,
  Trash2,
  TrendingUp,
  Users,
} from 'lucide-react';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import SidebarWidget from '@/components/widgets/SidebarWidget';
import { useUserStore } from '@/hooks';

import { useAgentsStore, useAgentsSync } from '../hooks';

const getStatusColor = (status: TwitterAgent['status']) => {
  switch (status) {
    case 'active':
      return 'bg-green-500';
    case 'training':
      return 'bg-yellow-500';
    case 'inactive':
      return 'bg-gray-400';
    default:
      return 'bg-gray-400';
  }
};

export default function MultiAgentWidget() {
  const router = useRouter();

  useAgentsSync();

  const { agents, activeAgentId, isLoading, setActiveAgent, updateAgent, removeAgent } =
    useAgentsStore();

  // Redirect to agent settings if any agent has 'waiting' status
  useEffect(() => {
    if (!isLoading && agents && agents.length > 0) {
      const waitingAgent = agents.find(agent => agent.status === 'waiting');
      if (waitingAgent) {
        setActiveAgent(waitingAgent.id);
        router.push(`/agent-settings?agent=${waitingAgent.id}`);
      }
    }
  }, [agents, isLoading, router, setActiveAgent]);

  const handleAgentClick = (agentId: string) => {
    setActiveAgent(agentId);
    router.push(`/dashboard?agent=${agentId}`);
  };

  const toggleAgentStatus = (agent: TwitterAgent) => {
    const newStatus = agent.status === 'active' ? 'inactive' : 'active';
    updateAgent(agent.id, { status: newStatus });
  };

  const handleDeleteAgent = (agentId: string) => {
    if (agents.length > 1) {
      removeAgent(agentId);
    }
  };

  const handleOpenAgentSettingsPage = (agent: TwitterAgent) => {
    router.push(`/agent-settings?agent=${agent.id}`);
  };

  if (isLoading) {
    return (
      <SidebarWidget>
        <div className="text-center space-y-3">
          <div className="w-8 h-8 mx-auto bg-muted animate-pulse rounded" />
          <p className="text-sm text-muted-foreground">Loading agents...</p>
        </div>
      </SidebarWidget>
    );
  }

  if (!agents || agents.length === 0) {
    return (
      <SidebarWidget>
        <div className="text-center space-y-3">
          <Users className="w-8 h-8 mx-auto text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No agents available</p>
        </div>
      </SidebarWidget>
    );
  }

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Agents ({agents.length})</span>
        </div>
      </div>

      {/* Agents List */}
      <div className="space-y-2">
        {agents.map((agent: TwitterAgent) => {
          const isActive = agent.id === activeAgentId;
          const isCreating = agent.isCreating;

          return (
            <div
              key={agent.id}
              aria-disabled={isCreating}
              className={`relative p-3 rounded-lg border transition-colors duration-200 cursor-pointer hover:shadow-sm ${isActive
                ? 'bg-primary/5 border-primary/20 shadow-sm'
                : 'bg-card hover:bg-secondary/30 border-border'
                } 
              ${isCreating ? 'opacity-50 pointer-events-none' : ''}`}
              onClick={() => !isCreating && handleAgentClick(agent.id)}
            >
              {/* Active Status Indicator */}
              <div
                className={`absolute top-2 right-2 w-2 h-2 rounded-full transition-opacity duration-200 ${isActive ? 'bg-primary shadow-sm opacity-100' : 'opacity-0'
                  }`}
              />

              {/* Agent Header */}
              <div className="flex items-center gap-3 mb-2">
                <div className="relative flex-shrink-0">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={agent.avatar || '/placeholder.svg'} alt="Profile" />
                    <AvatarFallback className="bg-primary/20 text-primary text-xs font-semibold">
                      {agent.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  {agent.isCreating ? (
                    <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75"></span>
                      <span className="relative inline-flex h-full w-full rounded-full bg-purple-500"></span>
                    </span>
                  ) : (
                    <div
                      className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-background ${getStatusColor(
                        agent.status
                      )}`}
                    />
                  )}
                </div>

                <div className="flex flex-1 min-w-0 flex-col">
                  {agent.isCreating ? (
                    <div className="flex items-start gap-1 text-xs text-muted-foreground">
                      <span>We are creating your agent...</span>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-medium text-sm truncate">{agent.name}</h3>
                      <p className="text-xs text-muted-foreground truncate">{agent.username}</p>
                    </>
                  )}
                </div>

                {/* Agent Menu */}
                {!isCreating && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={e => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 hover:bg-secondary"
                      >
                        <MoreHorizontal className="w-3 h-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <>
                        <DropdownMenuItem
                          onClick={e => {
                            e.stopPropagation();
                            toggleAgentStatus(agent);
                          }}
                        >
                          {agent.status === 'active' ? (
                            <>
                              <Pause className="w-4 h-4 mr-2" />
                              Pause
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-2" />
                              Activate
                            </>
                          )}
                        </DropdownMenuItem>
                        {agents.length > 1 && <DropdownMenuSeparator />}
                      </>
                      {agents.length > 1 && !agent.isCreating && (
                        <DropdownMenuItem
                          onClick={e => {
                            e.stopPropagation();
                            handleDeleteAgent(agent.id);
                          }}
                          className="text-red-600"
                          disabled={agent.isCreating}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>

              {/* AI Training Progress - Only show for active agent */}
              {isActive && (
                <div
                  className={`space-y-2 ${agent.isCreating ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">AI Training</span>
                    <span className="font-medium">{agent.aiTrainingProgress}%</span>
                  </div>
                  <Progress value={agent.aiTrainingProgress} className="h-1.5" />
                </div>
              )}

              {/* Quick Actions - Only show for active agent */}
              {isActive && (
                <div
                  className={`space-y-1.5 pt-2 border-t border-border ${agent.isCreating ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <Button
                    onClick={e => {
                      e.stopPropagation();
                      router.push(`/analytics?agent=${agent.id}`);
                    }}
                    size="sm"
                    variant="outline"
                    className="w-full h-7 text-xs font-medium justify-start bg-transparent"
                  >
                    <TrendingUp className="w-3 h-3 mr-2" />
                    Analytics
                  </Button>
                  <Button
                    onClick={e => {
                      e.stopPropagation();
                      handleOpenAgentSettingsPage(agent);
                    }}
                    size="sm"
                    variant="outline"
                    className="w-full h-7 text-xs font-medium justify-start bg-transparent"
                  >
                    <Settings className="w-3 h-3 mr-2" />
                    Settings
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
