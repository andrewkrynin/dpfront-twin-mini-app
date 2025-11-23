'use client';

import { Button } from '@dpfront/ui-system';
import { Info, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface NftMintSectionProps {
	postsCount?: number;
	mintPrice?: number;
	className?: string;
}

export const NftMintSection: React.FC<NftMintSectionProps> = ({
	postsCount = 1500,
	mintPrice = 20000,
	className = '',
}) => {
	const [isMinting, setIsMinting] = useState(false);

	const handleMint = async () => {
		setIsMinting(true);
		try {
			// Add your minting logic here
			await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate minting
			toast.success('NFT minted successfully!');
		} catch (error) {
			toast.error('Failed to mint NFT. Please try again.');
		} finally {
			setIsMinting(false);
		}
	};

	return (
		<div className={`w-full max-w-4xl mx-auto ${className}`}>
			<div className='flex items-center justify-between'>
				{/* Left side: NFT info */}
        <div>
				<div className='flex items-center gap-3'>
					<h2 className='font-bold'>NFT</h2>
					<Button
						variant='ghost'
						className='w-4 h-4 rounded-full flex items-center justify-center transition-colors'
						onClick={() =>
							toast.info(
								'Mint an NFT to own a unique digital representation of this social channel data.',
								{
									duration: 5000,
								}
							)
						}
					>
						<Info className='w-5 h-5 text-blue-600 dark:text-blue-400' />
					</Button>
          
				</div>

        {/* Posts count below */}
			<p className=''>
				{postsCount.toLocaleString()} posts
			</p>
      </div>

				{/* Right side: Mint button */}
				<Button
					onClick={handleMint}
					disabled={isMinting}
          size='sm'
				>
					{isMinting ? (
						<span className='flex items-center gap-2'>
							<div className='w-5 h-5 border-2 border-foreground border-t-transparent rounded-full animate-spin' />
							Minting...
						</span>
					) : (
						<span className='flex items-center gap-2'>
							<span>Mint NFT</span>
							<Sparkles className='w-5 h-5' />
							<span className='font-bold'>{mintPrice.toLocaleString()}</span>
						</span>
					)}
				</Button>
			</div>

			
		</div>
	);
};
