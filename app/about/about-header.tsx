'use client';

import gsap from 'gsap';
import { useEffect, useRef } from 'react';

export default function AboutHeader() {
	const headerRef = useRef<HTMLDivElement>(null);
	const line1Ref = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		// No motion means no motion: the headline is already in place.
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const ctx = gsap.context(() => {
			gsap.from([line1Ref.current], {
				y: '100%',
				duration: 1.2,
				ease: 'power3.out',
				delay: 0.3,
			});
		}, headerRef);

		return () => ctx.revert();
	}, []);

	return (
		<header ref={headerRef} className='about-header-section'>
			<div className='about-header-container'>
				<div className='about-header-row'>
					<div className='about-header-col'>
						<h1 className='about-header-title'>
							<span className='about-header-line'>
								<span ref={line1Ref} className='about-header-line-inner'>
									Code, models and agents
								</span>
							</span>
						</h1>
						<div className='about-header-subline-wrap'>
							<p className='about-header-subline'>
								I&apos;m Anuj Dubey. I build AI systems and full-stack products —
								currently as a Software Development Engineer at Ixana.
							</p>
							<p className='about-header-note'>
								The roles and dates live on the experience page. This one is
								about what I build and how.
							</p>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}
