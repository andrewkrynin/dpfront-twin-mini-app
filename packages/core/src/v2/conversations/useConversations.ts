import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import type { ConversationsResponse } from '../types/conversations.types';
import { conversationServiceV2 } from './conversations.service';

export interface UseConversationsOptions {
	enabled?: boolean;
	refetchInterval?: number | false;
	staleTime?: number;
	pageSize?: number;
}

export const useConversationsInfinite = (options: UseConversationsOptions = {}) => {
	const { enabled = true, staleTime = 5 * 60 * 1000, pageSize = 20 } = options;

	const query = useInfiniteQuery<ConversationsResponse, Error>({
		queryKey: ['conversations', 'infinite', pageSize],
		queryFn: async ({ pageParam = 0 }) => {
			const result = await conversationServiceV2.getAllConversations({
				limit: pageSize,
				offset: pageParam as number,
			});
			return result;
		},
		enabled,
		staleTime,
		refetchOnWindowFocus: false,
		getNextPageParam: (lastPage, allPages) => {
			const loadedCount = allPages.reduce((acc, page) => acc + page.conversations.length, 0);
			const hasMore = loadedCount < lastPage.totalCount;
			return hasMore ? loadedCount : undefined;
		},
		initialPageParam: 0,
	});

	const conversations = query.data?.pages.flatMap((page) => page.conversations) ?? [];
	const totalCount = query.data?.pages[0]?.totalCount ?? 0;

	return {
		conversations,
		totalCount,
		isLoading: query.isPending,
		isError: query.isError,
		error: query.error,
		hasNextPage: query.hasNextPage,
		fetchNextPage: query.fetchNextPage,
		isFetchingNextPage: query.isFetchingNextPage,
		refetch: query.refetch,
	};
};

export const useConversations = (options: UseConversationsOptions = {}) => {
	const { enabled = true, refetchInterval = false, staleTime = 5 * 60 * 1000 } = options;

	const query = useQuery<ConversationsResponse, Error>({
		queryKey: ['conversations'],
		queryFn: async () => {
			const result = await conversationServiceV2.getAllConversations();
			return result;
		},
		enabled,
		refetchInterval,
		staleTime,
		refetchOnWindowFocus: false,
	});

	return {
		conversations: query.data?.conversations,
		totalCount: query.data?.totalCount,
		limit: query.data?.limit,
		offset: query.data?.offset,
		isLoading: query.isPending,
		isError: query.isError,
		error: query.error,
		refetch: query.refetch,
		isRefetching: query.isRefetching,
	};
};
