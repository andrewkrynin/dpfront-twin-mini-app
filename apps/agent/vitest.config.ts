/// <reference types="vitest" />
import path from 'path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		globals: true,
		environment: 'jsdom',
		setupFiles: ['./vitest.setup.ts'],
	},
	resolve: {
		alias: {
			'@/*': path.resolve(__dirname, './'),
			'@dpfront/core/*': path.resolve(__dirname, '../../packages/core/src/*'),
			'@/components/*': path.resolve(__dirname, './components/*'),
			'@/features/*': path.resolve(__dirname, './features/*'),
			'@/hooks/*': path.resolve(__dirname, './hooks/*'),
			'@/services/*': path.resolve(__dirname, './services/*'),
			'@/types/*': path.resolve(__dirname, './types/*'),
			'@/utils/*': path.resolve(__dirname, './utils/*'),
			'@/lib/*': path.resolve(__dirname, './lib/*'),
		},
	},
});
