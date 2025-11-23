export interface Wallet {
	address: string;
	chainType:
		| 'ethereum'
		| 'solana'
		| 'bitcoin-segwit'
		| 'cosmos'
		| 'stellar'
		| 'sui'
		| 'tron'
		| 'near'
		| 'ton'
		| 'starknet'
		| 'spark'
		| 'torus'
		| 'base';
}
