'use client';

import { useLenis } from 'lenis/dist/lenis-react';
import { useRef, useState } from 'react';

const NUM_OF_BLOCKS = 3;

function opacityForBlock(activeBlock: number, blockNumber: number) {
	return activeBlock === blockNumber ? 1 : 0.2;
}

export default function Intro() {
	const refContainer = useRef<HTMLDivElement>(null);
	// Only the index of the lit line lives in state, so scrolling re-renders
	// this section when the lit line changes, not on every frame.
	const [activeBlock, setActiveBlock] = useState(0);

	useLenis(({ scroll }) => {
		const el = refContainer.current;
		if (!el) return;
		const { clientHeight, offsetTop } = el;
		const screenH = window.innerHeight;
		const halfH = screenH / 2;

		const percentY =
			Math.min(
				clientHeight + halfH,
				Math.max(-screenH, scroll - offsetTop) + halfH,
			) / clientHeight;

		const progress = Math.min(
			NUM_OF_BLOCKS - 0.5,
			Math.max(0.5, percentY * NUM_OF_BLOCKS),
		);
		setActiveBlock(Math.floor(progress));
	});

	return (
		<div
			ref={refContainer}
			className='relative z-10 bg-black text-white dark:bg-white  dark:text-black'
			id='intro'
		>
			<div className='mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-10 py-24 text-4xl font-semibold tracking-tight md:py-28 md:text-6xl lg:px-20 lg:py-3 lg:text-7xl'>
				<div className='leading-[1.15]'>
					<div
						className='intro-text'
						style={{ opacity: opacityForBlock(activeBlock, 0) }}
					>
						I build things.
					</div>
					<span
						className="intro-text inline-block after:content-['_']"
						style={{ opacity: opacityForBlock(activeBlock, 1) }}
					>
						From RAG platforms to AI agents, I turn complex problems into
						software people actually use.
					</span>
					<span
						className='intro-text inline-block'
						style={{ opacity: opacityForBlock(activeBlock, 2) }}
					>
						Next.js to FastAPI to AWS — I ship the whole stack.
					</span>
				</div>
			</div>
		</div>
	);
}
