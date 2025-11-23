/** @type {import('next').NextConfig} */
const nextConfig = {
	transpilePackages: ['@acme/ui-kit', '@dpfront/ui-system', '@dpfront/core', '@worldcoin/minikit-js'],
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'lh3.googleusercontent.com',
			},
			{
				protocol: 'https',
				hostname: 'ui-avatars.com',
			},
			{
				protocol: 'https',
				hostname: 'app.doppelgangers.ai',
			},
			{
				protocol: 'https',
				hostname: 'dev.doppelgangers.ai',
			},
			{
				protocol: 'https',
				hostname: 'platform-lookaside.fbsbx.com',
			},
			{
				protocol: 'https',
				hostname: 'pbs.twimg.com',
			},
		],
	},
	rewrites: async () => {
		return [
			{
				source: '/web/api/:path*',
				destination: `${process.env.NEXT_PUBLIC_API_BASE_URL_WEB}/web/api/:path*`,
			},
			{
				source: '/api/:path*',
				destination: `${process.env.NEXT_PUBLIC_API_BASE_URL_SERVER}/api/:path*`,
			},
		];
	},
	compress: true,
	poweredByHeader: false,
	reactStrictMode: true,
};

export default nextConfig;
