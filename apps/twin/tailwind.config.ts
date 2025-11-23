import { tailwindConfig } from '@dpfront/ui-system/theme';
import type { Config } from 'tailwindcss';

export default {
	...tailwindConfig,
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
		'../../packages/ui-system/src/**/*.{ts,tsx}',
	],
	plugins: [require('tailwindcss-animate')],
} satisfies Config;
