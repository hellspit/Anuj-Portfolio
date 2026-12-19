import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: '*',
			allow: '/',
		},
		sitemap: `https://dev-dubey-portfolio.vercel.app/sitemap.xml`,
		host: `https://dev-dubey-portfolio.vercel.app`,
	};
}
