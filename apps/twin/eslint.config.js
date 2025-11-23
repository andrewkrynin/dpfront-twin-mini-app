import { nextJsConfig } from '@dpfront/eslint-config/next-js';

/** @type {import("eslint").Linter.Config} */
export default [
	...nextJsConfig,
	{
		languageOptions: {
			parserOptions: {
				project: './tsconfig.json',
				tsconfigRootDir: import.meta.dirname,
			},
		},
	},
	{
		ignores: [
			'.next/**',
			'node_modules/**',
			'public/**',
			'*.config.js',
			'*.config.ts',
			'*.config.mjs',
			'postcss.config.*',
			'tailwind.config.*',
			'next.config.*',
			'eslint.config.*',
		],
	},
];
