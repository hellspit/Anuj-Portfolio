/**
 * The site's own address, for link previews, robots.txt and the sitemap.
 *
 * Set NEXT_PUBLIC_SITE_URL to pin it (for a custom domain). Otherwise Vercel
 * supplies VERCEL_PROJECT_PRODUCTION_URL, the production domain without the
 * scheme, so every deploy points at the live site. Locally it is localhost.
 */
function resolveSiteUrl(): string {
	const pinned = process.env.NEXT_PUBLIC_SITE_URL;
	if (pinned) return pinned.replace(/\/+$/, '');
	const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
	if (vercel) return `https://${vercel}`;
	return 'http://localhost:3000';
}

export const SITE_URL = resolveSiteUrl();
