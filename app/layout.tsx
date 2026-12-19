import Analytics from 'app/components/analytics/analytics';
import Navbar from 'app/components/navbar/navbar';
import LenisProvider from 'app/components/providers/LenisProvider';
import ThemeProvider from 'app/components/providers/ThemeProvider';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontVariables, mukta } from './fonts';
import { SITE_URL } from './lib/site';
import './tailwind.css';

export const metadata: Metadata = {
	title: {
		template: '%s | Anuj Dubey',
		default: 'Anuj Dubey',
	},
	description:
		'Anuj Dubey — Software Development Engineer building multi-agent LLM systems, RAG platforms, AI agents and full-stack web apps.',
	metadataBase: new URL(SITE_URL),
};

interface RootLayoutProps {
	children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
	return (
		<html
			lang='en'
			suppressHydrationWarning
			className={`${mukta.className} ${fontVariables}`}
		>
			<head>
				<link
					rel='apple-touch-icon'
					sizes='76x76'
					href='/static/favicons/favicon.ico'
				/>
				<link
					rel='icon'
					type='image/png'
					sizes='32x32'
					href='/static/favicons/favicon.ico'
				/>
				<link
					rel='icon'
					type='image/png'
					sizes='16x16'
					href='/static/favicons/favicon.ico'
				/>
				<meta name='msapplication-TileColor' content='#000000' />
				<meta name='theme-color' content='#000000' />
				<link rel='alternate' type='application/rss+xml' href='/feed.xml' />
			</head>
			<body className='bg-white text-black antialiased dark:bg-black dark:text-white selection:bg-primary-500 selection:text-white'>
				<ThemeProvider
					attribute='class'
					defaultTheme='dark'
					forcedTheme='dark'
					themes={['dark', 'light']}
				>
					<LenisProvider>
						<Navbar />
						{children}
					</LenisProvider>
					{process.env.NODE_ENV === 'production' && <Analytics />}
				</ThemeProvider>
			</body>
		</html>
	);
}
