'use client';

import { Sidebar, SidebarInset, SidebarProvider, SidebarTrigger } from '@dpfront/ui-system';
import type { ReactNode } from 'react';

interface AppShellProps {
	header?: ReactNode;
	sidebar?: ReactNode;
	children: ReactNode;
	className?: string;
	defaultOpen?: boolean;
}

export const AppShell = ({ header, sidebar, children, className = '', defaultOpen = true }: AppShellProps) => {
	return (
		<SidebarProvider defaultOpen={defaultOpen}>
			<div className={`flex h-screen w-full ${className}`}>
				{sidebar && (
					<Sidebar
						collapsible='icon'
						variant='sidebar'
					>
						{sidebar}
					</Sidebar>
				)}

				<SidebarInset className='flex flex-1 flex-col'>
					{header && (
						<header className='flex h-16 shrink-0 items-center gap-2 px-4'>
							<SidebarTrigger className='-ml-1' />
							<div className='flex flex-1 items-center justify-between'>{header}</div>
						</header>
					)}

					<main className='flex-1 overflow-auto'>
						<div className='h-full font-space-grotesk'>{children}</div>
					</main>
				</SidebarInset>
			</div>
		</SidebarProvider>
	);
};

export default AppShell;
