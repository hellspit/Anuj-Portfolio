import { type NextRequest, NextResponse } from 'next/server';

/**
 * The admin panel edits files in the repo, so it only works on a local
 * checkout: Vercel's file system is read-only, and a public login page with
 * paid AI endpoints behind it is an open door. On any Vercel deployment
 * /admin and /api/admin/* answer 404, as if they did not exist.
 *
 * Set ADMIN_ENABLED=true in an environment to open it there anyway.
 */
export function proxy(request: NextRequest) {
	const onVercel = process.env.VERCEL === '1';
	if (!onVercel || process.env.ADMIN_ENABLED === 'true') {
		return NextResponse.next();
	}
	if (request.nextUrl.pathname.startsWith('/api/')) {
		return NextResponse.json({ error: 'Not found' }, { status: 404 });
	}
	// Render the site's own 404 page.
	return NextResponse.rewrite(new URL('/_admin-disabled', request.url));
}

export const config = {
	matcher: ['/admin', '/admin/:path*', '/api/admin/:path*'],
};
