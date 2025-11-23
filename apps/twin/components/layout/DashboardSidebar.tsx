'use client';

import { useConversationsInfinite } from '@dpfront/core/v2/conversations';
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	Skeleton,
} from '@dpfront/ui-system';
import { HelpCircle, PlusCircle, Search, Sparkles, Users } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const menuItems = [
	{ icon: PlusCircle, label: 'Create', href: '/dashboard/create' },
	{ icon: Users, label: 'My Doppelgangers', href: '/dashboard/my-doppelgangers' },
	{ icon: Search, label: 'Explore', href: '/dashboard/explore' },
];

export const DashboardSidebar = () => {
	const pathname = usePathname();
	const router = useRouter();

	const showChatHistory =
		pathname?.includes('/dashboard/explore') ||
		pathname?.includes('/dashboard/chats') ||
		pathname?.includes('/dashboard/my-doppelgangers');

	// Fetch conversations with infinite scroll support
	const { conversations, isLoading, isError, hasNextPage, fetchNextPage, isFetchingNextPage } =
		useConversationsInfinite({
			enabled: showChatHistory,
			staleTime: 2 * 60 * 1000, // 2 minutes
			pageSize: 20, // Load 20 conversations at a time
		});

	// Ref for intersection observer
	const loadMoreRef = useRef<HTMLDivElement>(null);

	// Set up intersection observer for auto-loading more conversations
	useEffect(() => {
		if (!loadMoreRef.current || !hasNextPage || isFetchingNextPage) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const firstEntry = entries[0];
				if (firstEntry?.isIntersecting) {
					fetchNextPage();
				}
			},
			{ threshold: 0.1 },
		);

		observer.observe(loadMoreRef.current);

		return () => observer.disconnect();
	}, [hasNextPage, fetchNextPage, isFetchingNextPage]);

	const handleNavigation = (href: string) => {
		router.push(href);
	};

	const handleChatClick = (conversationId: string, agentId: number, doppelgangerId: number) => {
		router.push(`/dashboard/chats/${conversationId}?agentId=${agentId}&doppelgangerId=${doppelgangerId}`);
	};

	return (
		<>
			<SidebarHeader>
				<div className='flex items-center gap-2 px-2 py-4'>
					<span className='text-lg font-semibold group-data-[collapsible=icon]:hidden'>Doppelganger</span>
				</div>
			</SidebarHeader>

			<SidebarContent>
				{/* Main Navigation Menu */}
				<SidebarGroup>
					<SidebarGroupContent>
						<SidebarMenu>
							{menuItems.map((item) => {
								const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
								return (
									<SidebarMenuItem key={item.href}>
										<SidebarMenuButton
											onClick={() => handleNavigation(item.href)}
											isActive={isActive}
											tooltip={item.label}
										>
											<item.icon className='h-4 w-4' />
											<span>{item.label}</span>
										</SidebarMenuButton>
									</SidebarMenuItem>
								);
							})}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>

				{/* Chat History - shown only on explore and chats pages - Scrollable when many items */}
				{showChatHistory && (
					<SidebarGroup className='flex-1 overflow-hidden flex flex-col'>
						<SidebarGroupLabel className='px-4 py-2 text-xs font-semibold text-muted-foreground group-data-[collapsible=icon]:hidden'>
							Previous Chats
						</SidebarGroupLabel>
						<SidebarGroupContent className='flex-1 overflow-y-auto px-2 group-data-[collapsible=icon]:px-0'>
							<SidebarMenu className='gap-0.5 group-data-[collapsible=icon]:gap-1'>
								{isLoading &&
									Array.from({ length: 5 }, (_, i) => `skeleton-${i}`).map((key) => (
										<SidebarMenuItem key={key}>
											<div className='flex items-center gap-3 px-3 py-3 rounded-lg'>
												<Skeleton className='h-9 w-9 rounded-full shrink-0' />
												<div className='flex-1 space-y-2 group-data-[collapsible=icon]:hidden'>
													<Skeleton className='h-4 w-full' />
													<Skeleton className='h-3 w-24' />
												</div>
											</div>
										</SidebarMenuItem>
									))}

								{!isLoading && !isError && conversations?.length === 0 && (
									<div className='px-3 py-8 text-center text-sm text-muted-foreground group-data-[collapsible=icon]:hidden'>
										No conversations yet
									</div>
								)}

								{!isLoading &&
									!isError &&
									conversations?.map((conversation) => {
										const isActive = pathname?.includes(conversation.conversation_id);

										return (
											<SidebarMenuItem key={conversation.conversation_id}>
												<SidebarMenuButton
													onClick={() =>
														handleChatClick(
															conversation.conversation_id,
															conversation.agent.id,
															conversation.agent.doppelgangerId,
														)
													}
													isActive={isActive}
													tooltip={`${conversation.title} - ${conversation.agent.name}`}
													className='group/button h-auto min-h-[48px] py-2.5 px-3 gap-3 hover:bg-accent/50 data-[active=true]:bg-accent data-[active=true]:text-accent-foreground rounded-lg transition-colors duration-200 group-data-[collapsible=icon]:size-10 group-data-[collapsible=icon]:min-h-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:rounded-full'
												>
													<Avatar className='size-9 shrink-0 ring-2 ring-border transition-all duration-200 group-hover/button:ring-primary/30 group-hover/button:scale-105 group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:ring-1 group-hover/button:group-data-[collapsible=icon]:scale-100'>
														<AvatarImage
															src={conversation.agent.avatarImageUrl}
															alt={conversation.agent.name}
															className='object-cover object-center transition-opacity duration-200 group-hover/button:opacity-90'
														/>
														<AvatarFallback className='text-xs font-medium bg-primary/10 text-primary transition-colors duration-200 group-hover/button:bg-primary/20 group-data-[collapsible=icon]:text-[10px]'>
															{conversation.agent.name
																.split(' ')
																.map((n) => n[0])
																.join('')
																.toUpperCase()
																.slice(0, 2)}
														</AvatarFallback>
													</Avatar>
													<div className='flex flex-col items-start flex-1 min-w-0 gap-0.5 group-data-[collapsible=icon]:hidden'>
														<span className='truncate text-sm font-medium w-full leading-tight transition-colors duration-200 group-hover/button:text-foreground'>
															{conversation.title}
														</span>
														<span className='text-xs text-muted-foreground truncate w-full leading-tight transition-colors duration-200 group-hover/button:text-muted-foreground/80'>
															{conversation.agent.name}
														</span>
													</div>
												</SidebarMenuButton>
											</SidebarMenuItem>
										);
									})}

								{isError && (
									<div className='px-3 py-8 text-center text-sm text-destructive group-data-[collapsible=icon]:hidden'>
										Failed to load conversations
									</div>
								)}

								{/* Infinite scroll trigger - loads more when visible */}
								{!isLoading && hasNextPage && (
									<div
										ref={loadMoreRef}
										className='py-2'
									>
										{isFetchingNextPage && (
											<SidebarMenuItem>
												<div className='flex items-center gap-3 px-3 py-3 rounded-lg'>
													<Skeleton className='h-9 w-9 rounded-full shrink-0' />
													<div className='flex-1 space-y-2 group-data-[collapsible=icon]:hidden'>
														<Skeleton className='h-4 w-full' />
														<Skeleton className='h-3 w-24' />
													</div>
												</div>
											</SidebarMenuItem>
										)}
									</div>
								)}
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				)}
			</SidebarContent>

			<SidebarFooter>
				{/* FAQ Button */}
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							onClick={() => router.push('/faq')}
							tooltip='FAQ'
						>
							<HelpCircle className='h-4 w-4' />
							<span>FAQ</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>

				{/* Upgrade Plan Card - shown in expanded mode */}
				<div className='px-3 py-3 group-data-[collapsible=icon]:hidden'>
					<Card
						className='cursor-pointer border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 transition-all hover:shadow-md'
						onClick={() => router.push('/upgrade')}
					>
						<CardHeader>
							<div className='flex items-start gap-3'>
								<div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-100'>
									<Sparkles className='h-5 w-5 text-purple-600' />
								</div>
								<div className='flex-1 space-y-1'>
									<CardTitle className='text-sm font-semibold text-purple-900'>Upgrade Plan</CardTitle>
									<CardDescription className='text-xs text-purple-700'>Create more twins</CardDescription>
								</div>
							</div>
						</CardHeader>
					</Card>
				</div>

				{/* Upgrade Plan button - shown in collapsed mode */}
				<SidebarMenu className='hidden group-data-[collapsible=icon]:block'>
					<SidebarMenuItem>
						<SidebarMenuButton
							onClick={() => router.push('/upgrade')}
							tooltip='Upgrade Plan'
						>
							<Sparkles className='h-4 w-4' />
							<span>Upgrade</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
		</>
	);
};
