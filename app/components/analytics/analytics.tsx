'use client';

import { Analytics as VercelAnalytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Fragment } from 'react';

/** Cookieless page views and Core Web Vitals; no session recording. */
export default function Analytics() {
	return (
		<Fragment>
			<VercelAnalytics />
			<SpeedInsights />
		</Fragment>
	);
}
