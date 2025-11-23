'use client';

import { useStreamingChat } from '@dpfront/core';
import type { ChatMessage } from '@dpfront/core/types';
import { useDoppelgangersService } from '@dpfront/core/v2';
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Button,
	Input,
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@dpfront/ui-system/components';
import { useQueryClient } from '@tanstack/react-query';
import { Check, Copy, User as UserIcon } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { use, useCallback, useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CodeBlock } from '@/components/chat/CodeBlock';
import { useUserStore } from '@/hooks';

const ChatInput = ({
	inputValue,
	setInputValue,
	handleSendMessage,
	isStreaming,
	cancelStream,
}: {
	inputValue: string;
	setInputValue: (value: string) => void;
	handleSendMessage: (message: string) => void;
	isStreaming: boolean;
	cancelStream: () => void;
}) => {
	return (
		<div className='backdrop-blur-sm transition-all duration-300'>
			<div className='w-full max-w-4xl mx-auto px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 flex flex-col gap-2'>
				{/* Input Area */}
				<div className='w-full'>
					<div className='flex gap-1.5 sm:gap-2'>
						<div className='flex-1 relative min-w-0'>
							<div className='rounded-full shadow-sm border border-[#E5E7EB] p-1.5 sm:p-2 flex items-center gap-1 sm:gap-2 transition-all duration-200'>
								<div className='flex-1 min-w-0'>
									<Input
										disabled={isStreaming}
										value={inputValue}
										onChange={(e) => setInputValue(e.target.value)}
										onKeyDown={(e) => {
											if (e.key === 'Enter' && !e.shiftKey) {
												e.preventDefault();
												handleSendMessage(inputValue);
											}
										}}
										placeholder='Type your message...'
										className='w-full bg-transparent border-none focus:border-none focus:ring-0 focus-visible:border-none focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none focus:shadow-none focus-visible:shadow-none text-sm md:text-base focus:outline-none px-1 sm:px-2 md:px-3'
										style={{ fontSize: '16px', backgroundColor: 'transparent' }}
									/>
								</div>
								{isStreaming ? (
									<Button
										onClick={cancelStream}
										className='bg-red-500 hover:bg-red-600 text-white px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium shadow-none border-none flex items-center justify-center flex-shrink-0 min-w-[50px] sm:min-w-[60px]'
									>
										<span className='text-xs md:text-sm font-normal font-space-grotesk'>Stop</span>
									</Button>
								) : (
									<Button
										onClick={() => handleSendMessage(inputValue)}
										disabled={!inputValue.trim()}
										className='bg-[#5800C3] hover:bg-[#4A0099] text-white px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium shadow-none border-none flex items-center justify-center flex-shrink-0 min-w-[50px] sm:min-w-[60px]'
									>
										<span className='text-xs md:text-sm font-normal font-space-grotesk'>Send</span>
									</Button>
								)}
							</div>
						</div>
					</div>
				</div>

				{/* Footer */}
				<div className='text-center'>
					<p className='text-xs md:text-sm font-normal text-[#000000]'>
						Creating by <span className='text-[#5800C3] font-medium'>Doppelganger.ai</span>
					</p>
				</div>
			</div>
		</div>
	);
};

export default function ChatPageComponent({ params }: { params: Promise<{ id: string }> }) {
	const queryClient = useQueryClient();

	const user = useUserStore((state) => state.user);
	const { id } = use(params);

	const [inputValue, setInputValue] = useState('');

	const searchParams = useSearchParams();
	const agentIdParam = searchParams.get('agentId');
	const doppelgangerIdParam = searchParams.get('doppelgangerId');
	const messageParam = searchParams.get('message');

	const conversationIdParam = id;

	const doppelgangerId = doppelgangerIdParam ? Number(doppelgangerIdParam) : 0;

	const { doppelganger, isLoadingDoppelganger } = useDoppelgangersService({
		doppelgangerId,
		enabled: !!doppelgangerId,
	});

	const messagesEndRef = useRef<HTMLDivElement>(null);
	const hasInvalidatedRef = useRef(false);
	const hasAutoSentMessageRef = useRef(false);
	const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

	const isNewChat = !agentIdParam && !!doppelgangerIdParam;

	const handleCopyMessage = async (content: string, messageId: string) => {
		try {
			await navigator.clipboard.writeText(content);
			setCopiedMessageId(messageId);
			setTimeout(() => setCopiedMessageId(null), 2000);
		} catch (error) {
			console.error('Failed to copy message:', error);
		}
	};

	const {
		messages,
		isStreaming,
		isLoading: isChatLoading,
		error: chatError,
		sendMessage,
		cancelStream,
		agentId,
		conversationId,
	} = useStreamingChat(
		isNewChat
			? {
					doppelgangerId,
					doppelgangerProperties: {
						name: doppelganger?.name || '',
						description: doppelganger?.description || '',
						avatarImageUrl: doppelganger?.avatarImageUrl || '',
						isPublic: doppelganger?.isPublic || false,
					},
					onMessageComplete: (message) => {
						if (message.role === 'agent' && !hasInvalidatedRef.current) {
							hasInvalidatedRef.current = true;
							queryClient.invalidateQueries({ queryKey: ['conversations'] });
						}
					},
				}
			: {
					agentId: agentIdParam ? Number(agentIdParam) : undefined,
					conversationId: conversationIdParam || undefined,
				},
	);

	const handleSendMessage = useCallback(
		async (message: string) => {
			if (!message.trim()) return;

			setInputValue('');
			await sendMessage(message);
		},
		[sendMessage],
	);

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages.length]);

	// Auto-send message from URL parameter
	useEffect(() => {
		if (messageParam && !hasAutoSentMessageRef.current && !isStreaming && !isChatLoading && messages.length === 0) {
			hasAutoSentMessageRef.current = true;
			handleSendMessage(messageParam);
		}
	}, [messageParam, isStreaming, isChatLoading, messages.length, handleSendMessage]);

	if (isLoadingDoppelganger || !doppelganger) {
		return (
			<div className='flex-1 flex items-center justify-center'>
				<div className='text-center'>
					<div className='w-8 h-8 animate-spin mx-auto text-[#5800C3] border-2 border-[#C2C4F9] border-t-[#5800C3] rounded-full'></div>
					<p className='text-[#687699] mt-3'>Loading...</p>
				</div>
			</div>
		);
	}

	return (
		<div className='h-full w-full flex flex-col overflow-hidden'>
			<>
				{/* Twin Profile Header */}
				<div className='flex-shrink-0 px-2 sm:px-4 md:px-6 py-3 md:py-6'>
						<div className='w-full max-w-4xl mx-auto'>
							<div className='flex items-start md:items-center gap-2 sm:gap-3 md:gap-4'>
								{/* Avatar */}
								<Avatar className='w-10 sm:w-12 md:w-16 h-10 sm:h-12 md:h-16 cursor-pointer hover:opacity-80 transition-opacity flex-shrink-0'>
									<AvatarImage
										src={doppelganger.avatarImageUrl || undefined}
										alt={doppelganger.name}
									/>
									<AvatarFallback className='bg-[#B4D1C4] text-[#000000]'>
										<UserIcon
											size={20}
											className='sm:w-6 sm:h-6 md:w-8 md:h-8'
										/>
									</AvatarFallback>
								</Avatar>

								<div className='flex-1 flex flex-col gap-1 min-w-0'>
									<div className='flex items-center gap-2 md:gap-3'>
										<h1 className='text-sm sm:text-base md:text-lg lg:text-xl font-semibold font-space-grotesk truncate'>
											{doppelganger.name || ''}
										</h1>
									</div>

									<p className='text-xs md:text-sm font-normal leading-relaxed font-space-grotesk line-clamp-2'>
										{doppelganger.description || ''}
									</p>
								</div>
							</div>
						</div>
					</div>

					<main className='flex-1 px-2 sm:px-4 md:px-6 py-4 relative overflow-hidden'>
						<div className='w-full max-w-4xl mx-auto h-full overflow-y-auto scroll-smooth'>
							{isChatLoading && messages.length === 0 ? (
								<div className='flex items-center justify-center py-20'>
									<div className='text-center'>
										<div className='w-8 h-8 animate-spin mx-auto text-[#5800C3] border-2 border-[#C2C4F9] border-t-[#5800C3] rounded-full'></div>
										<p className='text-[#687699] mt-3'>Loading conversation...</p>
									</div>
								</div>
							) : (
								<div className='space-y-4 md:space-y-6'>
									{messages.map((message: ChatMessage) => (
										<div
											key={message.id}
											className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} px-1 group`}
										>
											<div className={`flex flex-col ${message.role === 'user' ? 'gap-2' : 'gap-0.5'}`}>
												<div
													className={`${
														message.role === 'user'
															? 'max-w-[90%] sm:max-w-[80%] md:max-w-[75%] lg:max-w-[500px] bg-accent/50 dark:bg-accent/30 rounded-[16px] md:rounded-[20px] shadow-sm px-2.5 sm:px-3 md:px-4 pt-2.5 sm:pt-3 md:pt-4 pb-1.5 sm:pb-2 md:pb-2.5'
															: 'w-full px-2.5 sm:px-3 md:px-4 pt-2.5 sm:pt-3 md:pt-4 pb-1.5 sm:pb-2 md:pb-2.5'
													} text-foreground`}
												>
													<div className='text-xs sm:text-sm leading-relaxed font-normal break-words overflow-wrap-anywhere prose prose-sm max-w-none dark:prose-invert'>
														<ReactMarkdown
															remarkPlugins={[remarkGfm]}
															components={{
																code({ node, inline, className, children, ...props }: any) {
																	return (
																		<CodeBlock
																			inline={inline}
																			className={className}
																			{...props}
																		>
																			{String(children).replace(/\n$/, '')}
																		</CodeBlock>
																	);
																},
															}}
														>
															{message.content}
														</ReactMarkdown>
														{message.isStreaming && (
															<span className='inline-block w-0.5 h-4 bg-foreground ml-0.5 animate-[blink_1s_ease-in-out_infinite]' />
														)}
													</div>
												</div>
												{!message.isStreaming && message.role === 'agent' && (
													<div className='flex justify-start pl-1'>
														<Tooltip>
															<TooltipTrigger asChild>
																<Button
																	variant='ghost'
																	size='sm'
																	onClick={() => handleCopyMessage(message.content, message.id)}
																	className='h-auto p-1.5 rounded-md hover:bg-accent/50 text-muted-foreground hover:text-foreground transition-all duration-200'
																	aria-label='Copy message'
																>
																	{copiedMessageId === message.id ? (
																		<Check className='w-4 h-4 text-green-500' />
																	) : (
																		<Copy className='w-4 h-4' />
																	)}
																</Button>
															</TooltipTrigger>
															<TooltipContent
																side='bottom'
																sideOffset={4}
															>
																{copiedMessageId === message.id ? 'Copied!' : 'Copy'}
															</TooltipContent>
														</Tooltip>
													</div>
												)}
												{!message.isStreaming && message.role === 'user' && (
													<div className='flex justify-end pr-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
														<Tooltip>
															<TooltipTrigger asChild>
																<Button
																	variant='ghost'
																	size='sm'
																	onClick={() => handleCopyMessage(message.content, message.id)}
																	className='h-auto p-1.5 rounded-md hover:bg-accent/50 text-muted-foreground hover:text-foreground transition-all duration-200'
																	aria-label='Copy message'
																>
																	{copiedMessageId === message.id ? (
																		<Check className='w-4 h-4 text-green-500' />
																	) : (
																		<Copy className='w-4 h-4' />
																	)}
																</Button>
															</TooltipTrigger>
															<TooltipContent
																side='bottom'
																sideOffset={4}
															>
																{copiedMessageId === message.id ? 'Copied!' : 'Copy'}
															</TooltipContent>
														</Tooltip>
													</div>
												)}
											</div>
										</div>
									))}

									{isStreaming && !messages.some((m) => m.role === 'agent' && m.isStreaming) && (
										<div className='flex justify-start px-1'>
											<div className='w-full p-2.5 sm:p-3 md:p-4 text-[#161424]'>
												<div className='flex items-center gap-1.5'>
													<span
														className='w-2 h-2 bg-[#5800C3] rounded-full animate-pulse'
														style={{ animationDelay: '0ms' }}
													/>
													<span
														className='w-2 h-2 bg-[#5800C3] rounded-full animate-pulse'
														style={{ animationDelay: '150ms' }}
													/>
													<span
														className='w-2 h-2 bg-[#5800C3] rounded-full animate-pulse'
														style={{ animationDelay: '300ms' }}
													/>
												</div>
											</div>
										</div>
									)}

									<div ref={messagesEndRef} />
								</div>
							)}
						</div>
					</main>

					<div className='flex-shrink-0'>
						<ChatInput
							inputValue={inputValue}
							setInputValue={setInputValue}
							handleSendMessage={handleSendMessage}
							isStreaming={isStreaming}
							cancelStream={cancelStream}
						/>
					</div>
				</>
		</div>
	);
}
