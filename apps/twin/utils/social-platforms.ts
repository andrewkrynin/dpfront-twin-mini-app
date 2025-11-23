export enum MediaSourcePlatform {
	X = 'x',
	INSTAGRAM = 'instagram',
}

export const socialPlatforms = [
	{ id: MediaSourcePlatform.X, value: 'x', label: 'X', img: 'twitter.svg', disabled: false },
	{ id: MediaSourcePlatform.INSTAGRAM, value: 'instagram', label: 'Instagram', img: 'instagram.svg', disabled: true },
] as const;
