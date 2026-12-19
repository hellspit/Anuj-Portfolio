import type { Metadata } from 'next';
import GamingPage from './gaming-page';
import './gaming.css';

export const metadata: Metadata = {
	title: 'Hobby',
	description:
		'Anuj Dubey off the clock — gaming, coding, and building apps, websites and software, plus the games I have played.',
};

export default function Page() {
	return <GamingPage />;
}
