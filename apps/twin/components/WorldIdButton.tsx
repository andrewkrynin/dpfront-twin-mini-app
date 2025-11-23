'use client';

import { Button } from '@dpfront/ui-system';
import { LogOut, ShieldCheck, Wallet } from 'lucide-react';
import { useWorldId } from '@/hooks';

interface WorldIdButtonProps {
	/**
	 * Button variant
	 */
	variant?: 'default' | 'outline' | 'ghost' | 'link';
	/**
	 * Button size
	 */
	size?: 'default' | 'sm' | 'lg' | 'icon' | 'xl';

	/**
	 * Show user info when verified
	 */
	showUserInfo?: boolean;
}

/**
 * Button component for World ID verification (proof of personhood)
 * Uses nullifier_hash for user identification instead of wallet address
 */
export function WorldIdButton({ variant = 'default', size = 'default', showUserInfo = false }: WorldIdButtonProps) {
	const { signIn, signOut, isLoading, isVerified, user } = useWorldId();

	const handleClick = async () => {
		if (isVerified) {
			await signOut();
		} else {
			await signIn();
		}
	};

	// Show user info if verified and showUserInfo is true
	if (isVerified && showUserInfo && user) {
		return (
			<div className='flex items-center gap-2'>
				<div className='flex items-center gap-2 px-3 py-2 bg-green-500/10 rounded-full'>
					<ShieldCheck className='w-4 h-4 text-green-500' />
					<span className='text-sm font-medium text-green-500'>
						{user.verificationLevel === 'orb' ? 'Orb Verified' : 'Device Verified'}
					</span>
				</div>
				<Button
					variant={variant}
					size={size}
					onClick={handleClick}
					disabled={isLoading}
				>
					<LogOut className='w-4 h-4 mr-2' />
					Sign Out
				</Button>
			</div>
		);
	}

	return (
		<Button
			variant={variant}
			size={size}
			onClick={handleClick}
			disabled={isLoading}
			className={'rounded-full'}
		>
			{isVerified ? (
				<>
					<LogOut className='w-4 h-4 mr-2' />
					Sign Out
				</>
			) : (
				<>
					<Wallet className='w-4 h-4 mr-2' />
					{isLoading ? 'Verifying...' : 'Sign In'}
				</>
			)}
		</Button>
	);
}
