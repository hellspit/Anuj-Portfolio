import classNames from 'classnames';
import Link from 'next/link';
import { merryWeather } from '../../fonts';
import { GITHUB_URL, LINKEDIN_URL } from '../../lib/social';
import { AtSignIcon } from '../layouts/icons/at-sign-icon';
import { GithubIcon } from '../layouts/icons/github-icon';
import { LinkedinIcon } from '../layouts/icons/linkedin-icon';
import Magnetic from '../Magnetic';
import SplashCursor from '../splash-cursor';
import ArrowDown from './arrow-down';

/** One line to revert if this reads as overclaiming. */
const HERO_H1 = 'I build AI systems and full-stack products that ship.';

/** Proof under the pitch, so a recruiter sees it before scrolling. */
const CREDENTIALS = [
	'SIH 2025 Grand Finalist',
	'First-author paper · AIIoT 2025',
	'97% accuracy · EEG epilepsy research',
];

export default function Hero() {
	return (
		<main className='relative min-h-svh w-screen overflow-hidden'>
			<SplashCursor
				containerClassName='min-h-svh w-screen'
				usePrimaryColors={true}
				SPLAT_RADIUS={0.5}
				SPLAT_FORCE={8000}
			>
				<div
					className={classNames('relative min-h-svh', merryWeather.className)}
				>
					<ArrowDown />
					<div className='absolute top-[20%] md:top-[40%] max-w-5xl flex-col space-y-4 justify-center px-8 md:px-24 lg:ml-14'>
						<h1 className='text-2xl font-medium md:mr-4 md:text-4xl'>
							{HERO_H1}
						</h1>
						<section className='relative z-10'>
							<p className='text-base'>
								Software Development Engineer at Ixana — I build multi-agent LLM
								systems, RAG platforms and AI agents, from Next.js frontends to
								FastAPI services on AWS.
							</p>
							<ul className='mt-4 flex flex-wrap gap-2 text-xs md:text-sm'>
								{CREDENTIALS.map((c) => (
									<li
										key={c}
										className='rounded-full border border-white/20 bg-white/5 px-3 py-1 text-gray-200'
									>
										{c}
									</li>
								))}
							</ul>
						</section>
						<section className='relative z-10 flex space-x-4 items-center text-sm'>
							<div>
								<p>More about me: </p>
								<div className='flex -ml-2'>
									<Magnetic strength={25}>
										<Link
											href={LINKEDIN_URL}
											target='_blank'
											rel='noreferrer'
											aria-label='linkedin'
											data-skip-splash-cursor
										>
											<LinkedinIcon className='h-9 w-9' />
										</Link>
									</Magnetic>
									<Magnetic strength={25}>
										<Link
											href={GITHUB_URL}
											target='_blank'
											rel='noreferrer'
											aria-label='github'
											data-skip-splash-cursor
										>
											<GithubIcon className='h-9 w-9' />
										</Link>
									</Magnetic>
									<Magnetic strength={25}>
										<Link
											href='mailto:anuj.dubey.dev@gmail.com'
											aria-label='email'
											rel='noreferrer'
											data-skip-splash-cursor
										>
											<AtSignIcon className='h-9 w-9' />
										</Link>
									</Magnetic>
								</div>
							</div>
							<div className='h-14 border-l border-gray-300' />
							<div
								className='flex flex-wrap space-x-3 space-y-1'
								data-skip-splash-cursor
							>
								<Magnetic strength={20}>
									<Link href='/work' className='inline-block py-3'>
										See all work →
									</Link>
								</Magnetic>
							</div>
						</section>
					</div>
				</div>
			</SplashCursor>
		</main>
	);
}
