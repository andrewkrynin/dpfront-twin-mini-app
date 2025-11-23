'use client';

import { agentService, Tweet } from '@dpfront/core/services';
import { useRef, useState, useMemo } from 'react';

const mapToTweet = (suggestion: { text: string; image?: string }, idx: number): Tweet => ({
  id: suggestion.text || `tweet-${idx}`,
  content: suggestion.text,
  engagement: {
    likes: Math.floor(Math.random() * 1000),
    retweets: Math.floor(Math.random() * 500),
    replies: Math.floor(Math.random() * 200),
  },
  timestamp: new Date(Date.now() - idx * 3600 * 1000).toISOString(),
  trend: 'General',
  confidence: 80 + Math.floor(Math.random() * 20),
});

export const useVariants = () => {
  const [variants, setVariants] = useState<{ text: string; image?: string; id: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const latestRequestRef = useRef<string | null>(null);

  const loadVariants = async (text: string, options?: { source?: string; replyToId?: string }) => {
    latestRequestRef.current = text;
    setIsLoading(true);
    setVariants([]);
    setSelectedIndex(null);

    try {
      const res = await agentService.getTextVariants(text, options);

      if (res.variants && latestRequestRef.current === text) {
        const newVariants = res.variants.map((variant: string, idx: number) => ({
          text: variant,
          id: `${text}-${idx}`,
        }));
        setVariants(newVariants);
      }
    } catch (error) {
      console.error('Failed to load variants:', error);
    } finally {
      if (latestRequestRef.current === text) {
        setIsLoading(false);
      }
    }
  };

  const selectVariant = (index: number) => setSelectedIndex(index);
  const updateVariant = (index: number, text: string) => {
    setVariants(prev =>
      prev.map((variant, i) => (i === index ? { ...variant, text, id: text } : variant))
    );
  };
  const reset = () => {
    setVariants([]);
    setSelectedIndex(null);
    setIsLoading(false);
    latestRequestRef.current = null;
  };

  const mappedTweets = useMemo(
    () => variants.map((tweet, idx) => mapToTweet(tweet, idx)),
    [variants]
  );

  return {
    variants,
    mappedTweets,
    isLoading,
    selectedIndex,
    selectedVariant: selectedIndex !== null ? variants[selectedIndex] : null,
    loadVariants,
    selectVariant,
    updateVariant,
    reset,
  };
};

export const useEditMode = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState('');
  const startEdit = (text: string) => {
    setEditText(text);
    setIsEditing(true);
  };
  const cancelEdit = () => {
    setIsEditing(false);
    setEditText('');
  };
  const saveEdit = () => {
    setIsEditing(false);
    return editText;
  };
  return {
    isEditing,
    editText,
    setEditText,
    startEdit,
    cancelEdit,
    saveEdit,
  };
};