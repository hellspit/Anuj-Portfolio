import type { NextConfig } from 'next';

const umami_url = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_URL ?? '';

const nextConfig: NextConfig = {
	reactStrictMode: true,
	pageExtensions: ['ts', 'tsx'],
	transpilePackages: ['next-mdx-remote'],
	reactCompiler: false,
	// The photography archive is the only heavy image set on the site, and
	// every file in it is immutable. AVIF first, the qualities /hobby actually
	// asks for (Next 16 coerces anything outside the allowlist), and a one-year
	// cache. deviceSizes and imageSizes stay at the Next 16 defaults.
	images: {
		formats: ['image/avif', 'image/webp'],
		qualities: [75, 82, 88, 90],
		minimumCacheTTL: 31536000,
	},
	async rewrites() {
		// Add clean paths for demo files in /public here.
		return [];
	},
};

export default nextConfig;
