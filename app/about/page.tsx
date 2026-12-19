import type { Metadata } from 'next';
import AboutPage from './about-page';

export const metadata: Metadata = {
	title: 'About',
	description:
		'About Anuj Dubey — Software Development Engineer at Ixana and B.Tech student at IIIT Kalyani.',
};

export default function Page() {
	return <AboutPage />;
}
