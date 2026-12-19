'use client';

import { useLenis } from 'lenis/dist/lenis-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import '../../work/work.css';
import Magnetic from '../Magnetic';
import './work-highlights.css';
import { ROTATE_MS } from './workHighlights';

/** Every link out of this section tells the case study where the reader came from. */
const FROM_HOME = '?from=home';

interface Badge {
	label: string;
	colorClass: string;
}

/**
 * One slide. Every field is the work page's own — the work item in
 * app/work/constants.ts and its case study in data/case-studies-v2.json —
 * assembled in works.tsx at build time. Nothing here is typed by hand.
 */
export interface HighlightCardData {
	slug: string;
	title: string;
	outcome: string;
	company: string;
	domain: string;
	demoUrl?: string;
	image: string;
	color?: string;
	badge: Badge | null;
	metrics: {
		value: string;
		sub?: string;
		label: string;
		countUp?: number;
	}[];
	/** The case study's summary — Problem, What I did, Result. */
	summary: { lead: string; text: string }[];
	role: string;
	stage: string;
}

interface WorkHighlightsProps {
	cards: HighlightCardData[];
}

const pad = (n: number) => String(n).padStart(2, '0');

function Slide({
	card,
	index,
	total,
	active,
}: {
	card: HighlightCardData;
	index: number;
	total: number;
	active: boolean;
}) {
	const href = `/work/${card.slug}${FROM_HOME}`;

	return (
		<article
			className='wh-slide'
			data-active={active}
			aria-roledescription='slide'
			aria-label={`${index + 1} of ${total}: ${card.title}`}
			aria-hidden={!active}
			inert={!active}
		>
			{/* Left, dark: the cover and the facts about the project. */}
			<div className='wh-slide-dark'>
				<div className='wh-slide-top'>
					<span className='wh-slide-count'>
						{pad(index + 1)} <span>/ {pad(total)}</span>
					</span>
				</div>

				<Link href={href} className='wh-slide-media' tabIndex={-1}>
					<div
						className='wh-slide-media-bg'
						style={{ backgroundColor: card.color }}
					/>
					<Image
						src={`/static/images/project/${card.image}`}
						alt=''
						fill
						className='wh-slide-img'
						sizes='(max-width: 900px) 100vw, 50vw'
						priority={index === 0}
					/>
				</Link>

				<dl className='wh-slide-facts'>
					<div>
						<dt>Company</dt>
						<dd>{card.company}</dd>
					</div>
					<div>
						<dt>Domain</dt>
						<dd>{card.domain}</dd>
					</div>
					<div>
						<dt>Role</dt>
						<dd>{card.role}</dd>
					</div>
				</dl>

				<dl className='wh-slide-metrics'>
					{card.metrics.map((metric) => (
						<div className='wh-slide-metric' key={metric.label}>
							<dt>
								{metric.value}
								{metric.sub && <span> {metric.sub}</span>}
							</dt>
							<dd>{metric.label}</dd>
						</div>
					))}
				</dl>
			</div>

			{/* Right, light: the story. */}
			<div className='wh-slide-light'>
				<p className='wh-slide-eyebrow'>Case study</p>
				<h3 className='wh-slide-title'>
					<Link href={href}>{card.title}</Link>
				</h3>
				<p className='wh-slide-outcome'>{card.outcome}</p>

				<div className='wh-slide-summary'>
					{card.summary.map((para) => (
						<p key={para.lead}>
							<strong>{para.lead}</strong>
							{para.text}
						</p>
					))}
				</div>

				<div className='wh-slide-actions'>
					<Link href={href} className='wh-slide-cta'>
						Read case study <span aria-hidden='true'>→</span>
					</Link>
				</div>
			</div>
		</article>
	);
}

/**
 * Selected work: one project at a time, three in all, rotating on its own.
 * The dot under each slide fills over ROTATE_MS and its animation's end is
 * what moves the carousel on, so the progress a reader sees and the timer
 * that advances the slide can never disagree. Hovering, focusing inside,
 * scrolling the section out of view or hiding the tab pauses it; reduced
 * motion turns autoplay off entirely.
 */
export default function WorkHighlights({ cards }: WorkHighlightsProps) {
	const rootRef = useRef<HTMLElement>(null);
	const [active, setActive] = useState(0);
	const [hovered, setHovered] = useState(false);
	const [focused, setFocused] = useState(false);
	const [visible, setVisible] = useState(false);
	const [tabHidden, setTabHidden] = useState(false);
	const [reduced, setReduced] = useState(false);
	const touchX = useRef<number | null>(null);

	const total = cards.length;
	const paused = hovered || focused || !visible || tabHidden;

	const go = useCallback(
		(next: number) => setActive(((next % total) + total) % total),
		[total],
	);

	useEffect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		setReduced(mq.matches);
		const onChange = () => setReduced(mq.matches);
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	}, []);

	useEffect(() => {
		const el = rootRef.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([entry]) => setVisible(entry.isIntersecting),
			{ threshold: 0.35 },
		);
		io.observe(el);
		const onVis = () => setTabHidden(document.hidden);
		document.addEventListener('visibilitychange', onVis);
		return () => {
			io.disconnect();
			document.removeEventListener('visibilitychange', onVis);
		};
	}, []);

	const lenis = useLenis();

	// The case study's "Back to home" points at /#work. The browser's own hash
	// jump happens before fonts and images settle, so land it again once Lenis
	// is running.
	useEffect(() => {
		if (!lenis || window.location.hash !== '#work') return;
		const id = window.setTimeout(() => {
			lenis.scrollTo('#work', { immediate: true });
		}, 0);
		return () => window.clearTimeout(id);
	}, [lenis]);

	if (total === 0) return null;

	return (
		<section
			className='work-highlights'
			ref={rootRef}
			id='work'
			aria-roledescription='carousel'
			aria-label='Selected work'
		>
			<div className='wh-shell'>
				<header className='wh-head'>
					<h2 className='wh-title'>Selected work.</h2>
				</header>
			</div>

			<div className='wh-band'>
				{/* biome-ignore lint/a11y/noStaticElementInteractions: hover/focus only pause autoplay; every control is a real button or link */}
				<div
					className='wh-stage'
					aria-live={paused ? 'polite' : 'off'}
					onMouseEnter={() => setHovered(true)}
					onMouseLeave={() => setHovered(false)}
					onFocus={() => setFocused(true)}
					onBlur={(e) => {
						if (!e.currentTarget.contains(e.relatedTarget as Node)) {
							setFocused(false);
						}
					}}
					onKeyDown={(e) => {
						if (e.key === 'ArrowLeft') go(active - 1);
						if (e.key === 'ArrowRight') go(active + 1);
					}}
					onTouchStart={(e) => {
						touchX.current = e.touches[0].clientX;
					}}
					onTouchEnd={(e) => {
						if (touchX.current === null) return;
						const dx = e.changedTouches[0].clientX - touchX.current;
						if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
						touchX.current = null;
					}}
				>
					{cards.map((card, i) => (
						<Slide
							key={card.slug}
							card={card}
							index={i}
							total={total}
							active={i === active}
						/>
					))}
				</div>

				<div className='wh-controls'>
					<div className='wh-arrows'>
						<button
							type='button'
							className='wh-arrow'
							onClick={() => go(active - 1)}
							aria-label='Previous project'
						>
							←
						</button>
						<button
							type='button'
							className='wh-arrow'
							onClick={() => go(active + 1)}
							aria-label='Next project'
						>
							→
						</button>
					</div>
					<div className='wh-dots' role='tablist' aria-label='Choose a project'>
						{cards.map((card, i) => (
							<button
								key={card.slug}
								type='button'
								role='tab'
								aria-selected={i === active}
								aria-label={`Show ${card.title}`}
								className='wh-dot'
								data-active={i === active}
								onClick={() => go(i)}
							>
								{i === active && (
									<span
										// A new key restarts the fill whenever the slide changes.
										key={`fill-${active}`}
										className='wh-dot-fill'
										style={{
											animationDuration: `${ROTATE_MS}ms`,
											animationPlayState: paused ? 'paused' : 'running',
											animationName: reduced ? 'none' : undefined,
										}}
										onAnimationEnd={() => go(active + 1)}
									/>
								)}
							</button>
						))}
					</div>

					<div className='wh-all'>
						<Magnetic strength={12}>
							<Link href='/work?filter=all' className='wh-all-link'>
								See all work →
							</Link>
						</Magnetic>
					</div>
				</div>
			</div>
		</section>
	);
}
