'use client';

import { useAgents } from '@dpfront/core/hooks';
import { TwitterAgent } from '@dpfront/core/types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import React from 'react';

interface AgentsStore {
  agents: TwitterAgent[];
  activeAgentId: string | null;
  isLoading: boolean;

  setAgents: (agents: TwitterAgent[]) => void;
  addAgent: (agent: Omit<TwitterAgent, 'id' | 'createdAt'>) => void;
  removeAgent: (id: string) => void;
  setActiveAgent: (id: string) => void;
  updateAgent: (id: string, updates: Partial<TwitterAgent>) => void;
  getActiveAgent: () => TwitterAgent | null;
  setLoading: (loading: boolean) => void;
}

export const useAgentsStore = create<AgentsStore>()(
  persist(
    (set, get) => ({
      agents: [],
      activeAgentId: null,
      isLoading: false,

      setAgents: agents => {
        set(state => ({
          agents,
          activeAgentId: state.activeAgentId || agents[0]?.id || null,
        }));
      },

      setLoading: loading => set({ isLoading: loading }),

      addAgent: agentData => {
        const newAgent: TwitterAgent = {
          ...agentData,
          id: Date.now().toString(),
          createdAt: new Date(),
        };

        set(state => ({
          agents: [...state.agents, newAgent],
          activeAgentId: newAgent.id,
        }));
      },

      removeAgent: id => {
        set(state => {
          const filteredAgents = state.agents.filter(agent => agent.id !== id);
          const newActiveId =
            state.activeAgentId === id ? filteredAgents[0]?.id || null : state.activeAgentId;

          return {
            agents: filteredAgents,
            activeAgentId: newActiveId,
          };
        });
      },

      setActiveAgent: id => {
        set({ activeAgentId: id });
      },

      updateAgent: (id, updates) => {
        set(state => ({
          agents: state.agents.map(agent => (agent.id === id ? { ...agent, ...updates } : agent)),
        }));
      },

      getActiveAgent: () => {
        const state = get();
        return state.agents.find(agent => agent.id === state.activeAgentId) || null;
      },
    }),
    {
      name: 'agents-store',
    }
  )
);

export const useAgentsSync = () => {
  const { agents: serverAgents, isGettingAgents, error } = useAgents();
  const { setAgents, setLoading } = useAgentsStore();

  React.useEffect(() => {
    setLoading(isGettingAgents);

    if (serverAgents) {
      const agentsArray = Array.isArray(serverAgents) ? serverAgents : serverAgents?.agents || [];

      const transformedAgents: TwitterAgent[] = agentsArray.map((agent: TwitterAgent) => ({
        id: agent.id,
        name: agent.name || '',
        username: agent.username || ``,
        avatar: agent.avatar,
        isActive: agent.isActive || false,
        aiTrainingProgress: agent.aiTrainingProgress || 0,
        status: agent.status || 'inactive',
        createdAt: new Date(agent.createdAt || Date.now()),
        lastActivity: agent.lastActivity ? new Date(agent.lastActivity) : undefined,
        metrics: agent.metrics,
        isCreating: agent.isCreating || false,
        followers_count: agent?.followers_count || 0,
        following_count: agent?.following_count || 0,
        tweet_count: agent?.tweet_count || 0,
        listed_count: agent?.listed_count || 0,
      }));

      setAgents(transformedAgents);
    }
  }, [serverAgents, isGettingAgents, setAgents, setLoading]);
};
