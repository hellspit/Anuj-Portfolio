'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import Magnetic from '../components/Magnetic';
import {
	type Game,
	type GameStatus,
	games,
	highlights,
	STATUS_LABEL,
} from './games';
import { useRevealGroup } from './use-reveal';

/* ── The three hobbies, as a character select ─────────────────────── */

const HOBBIES = [
	{
		key: '1',
		className: 'Gamer',
		title: 'Playing games',
		glyph: '▶',
		line: 'Where I go to switch off — and where I learned to love good systems, tight controls and a hard boss.',
		stats: [
			['Mode', 'Single & multiplayer'],
			['Skill', 'Never skips a side quest'],
		],
		href: '#library',
		cta: 'Open library',
	},
	{
		key: '2',
		className: 'Coder',
		title: 'Coding',
		glyph: '</>',
		line: 'Writing code for fun, not just for work — trying a new language, a new framework or a strange idea at 2 a.m.',
		stats: [
			['Main', 'Python · TypeScript'],
			['Buff', '+10 focus after midnight'],
		],
		href: 'https://github.com/hellspit',
		cta: 'GitHub',
	},
	{
		key: '3',
		className: 'Builder',
		title: 'Building apps, websites & software',
		glyph: '◆',
		line: 'Turning ideas into things people can click — from a 3D church in the browser to a quantum circuit simulator.',
		stats: [
			['Crafted', 'Web · AI · 3D · tools'],
			['Loot', 'Ships it, then ships v2'],
		],
		href: '/work?filter=personal',
		cta: 'See builds',
	},
] as const;

/* ── Library helpers ───────────────────────────────────────────────── */

type Filter = 'all' | GameStatus;
type Sort = 'recent' | 'title' | 'hours' | 'rating';

const FILTERS: Filter[] = [
	'all',
	'played',
	'playing',
	'completed',
	'backlog',
	'dropped',
];
const SORTS: { key: Sort; label: string }[] = [
	{ key: 'recent', label: 'Default order' },
	{ key: 'title', label: 'A – Z' },
	{ key: 'hours', label: 'Most played' },
	{ key: 'rating', label: 'Top rated' },
];

/** Filters and sorts only appear once the data can use them. */
const STATUSES_USED = new Set(games.map((g) => g.status)).size;
const SORTS_USED = SORTS.filter(
	(s) =>
		(s.key !== 'hours' || games.some((g) => g.hours)) &&
		(s.key !== 'rating' || games.some((g) => g.rating)),
);

function topGenre(list: Game[]): string {
	const tally = new Map<string, number>();
	for (const g of list)
		for (const genre of g.genres) tally.set(genre, (tally.get(genre) ?? 0) + 1);
	let best = '';
	let n = 0;
	for (const [genre, c] of tally)
		if (c > n) {
			best = genre;
			n = c;
		}
	return best || '—';
}

/** A stable hue per title, so a coverless card always looks the same. */
function hueOf(text: string): number {
	let h = 0;
	for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 360;
	return h;
}

function initials(title: string): string {
	return title
		.split(/\s+/)
		.filter((w) => /[a-z0-9]/i.test(w) && !/^(of|the|a|an|and)$/i.test(w))
		.slice(0, 2)
		.map((w) => w[0]?.toUpperCase())
		.join('');
}

function Cover({ game }: { game: Game }) {
	if (game.cover)
		return (
			<Image
				src={`/static/images/games/${game.cover}`}
				alt={`${game.title} cover`}
				fill
				sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px'
				className='gm-cover-img'
			/>
		);
	const h = hueOf(game.title);
	return (
		<span
			className='gm-cover-card'
			style={{
				background: `linear-gradient(150deg, hsl(${h} 70% 22%), hsl(${(h + 60) % 360} 80% 12%))`,
			}}
			aria-hidden='true'
		>
			<span className='gm-cover-initials'>{initials(game.title)}</span>
			<span className='gm-cover-title'>{game.title}</span>
		</span>
	);
}

function Pips({ value }: { value: number }) {
	return (
		<span className='gm-pips' role='img' aria-label={`Rated ${value} out of 5`}>
			{[1, 2, 3, 4, 5].map((i) => (
				<span key={i} className='gm-pip' data-on={i <= Math.round(value)} />
			))}
		</span>
	);
}

/* ── The Konami code, because of course ────────────────────────────── */

const KONAMI = [
	'ArrowUp',
	'ArrowUp',
	'ArrowDown',
	'ArrowDown',
	'ArrowLeft',
	'ArrowRight',
	'ArrowLeft',
	'ArrowRight',
	'b',
	'a',
];

function useKonami(onUnlock: () => void) {
	useEffect(() => {
		let i = 0;
		const onKey = (e: KeyboardEvent) => {
			const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
			i = key === KONAMI[i] ? i + 1 : key === KONAMI[0] ? 1 : 0;
			if (i === KONAMI.length) {
				i = 0;
				onUnlock();
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [onUnlock]);
}

/* ── Page ──────────────────────────────────────────────────────────── */

export default function GamingPage() {
	const pageRef = useRevealGroup<HTMLElement>();
	const [filter, setFilter] = useState<Filter>('all');
	const [sort, setSort] = useState<Sort>('recent');
	const [achievement, setAchievement] = useState(false);

	const unlock = useMemo(
		() => () => {
			setAchievement(true);
			window.setTimeout(() => setAchievement(false), 4200);
		},
		[],
	);
	useKonami(unlock);

	const stats = useMemo(
		() => ({
			total: games.length,
			completed: games.filter((g) => g.status === 'completed').length,
			hours: games.reduce((s, g) => s + (g.hours ?? 0), 0),
			genre: topGenre(games),
			genres: new Set(games.flatMap((g) => g.genres)).size,
			favourites: games.filter((g) => g.favourite).length,
		}),
		[],
	);

	const counts = useMemo(() => {
		const c: Record<Filter, number> = {
			all: games.length,
			played: 0,
			playing: 0,
			completed: 0,
			backlog: 0,
			dropped: 0,
		};
		for (const g of games) c[g.status] += 1;
		return c;
	}, []);

	const shown = useMemo(() => {
		const list = games
			.map((g, i) => ({ g, i }))
			.filter(({ g }) => filter === 'all' || g.status === filter);
		list.sort((a, b) => {
			const fav = Number(!!b.g.favourite) - Number(!!a.g.favourite);
			if (fav) return fav;
			switch (sort) {
				case 'title':
					return a.g.title.localeCompare(b.g.title);
				case 'hours':
					return (b.g.hours ?? 0) - (a.g.hours ?? 0);
				case 'rating':
					return (b.g.rating ?? 0) - (a.g.rating ?? 0);
				default:
					return a.i - b.i;
			}
		});
		return list.map(({ g }) => g);
	}, [filter, sort]);

	return (
		<main className='gm-page' ref={pageRef}>
			{/* ── Hero ─────────────────────────────────────────────── */}
			<section className='gm-hero'>
				<div className='gm-shell gm-hero-grid'>
					<div className='gm-hero-copy'>
						<p className='gm-eyebrow reveal'>
							<span className='gm-dot' /> Player 01 · Anuj Dubey
						</p>
						<h1 className='gm-title reveal' data-reveal-delay='0.06'>
							Off the clock,
							<br />
							I&rsquo;m in the game.
						</h1>
						<p className='gm-lead reveal' data-reveal-delay='0.12'>
							Gaming, coding, and building apps, websites and software — the
							things I do when nobody&rsquo;s paying me to.
						</p>
						<span className='reveal' data-reveal-delay='0.18'>
							<Magnetic strength={18}>
								<Link href='#library' className='gm-cta'>
									<span className='gm-cta-fill' />
									<span className='gm-cta-label'>
										Press start <span aria-hidden='true'>→</span>
									</span>
								</Link>
							</Magnetic>
						</span>
					</div>

					<aside
						className='gm-hud reveal'
						data-reveal-delay='0.2'
						aria-label='Save file'
					>
						<div className='gm-hud-head'>
							<span>Save file</span>
							<span className='gm-hud-slot'>Slot 01</span>
						</div>
						<dl className='gm-hud-stats'>
							<div>
								<dt>Games</dt>
								<dd>{stats.total}</dd>
							</div>
							<div>
								<dt>Genres</dt>
								<dd>{stats.genres}</dd>
							</div>
							<div>
								<dt>Favourites</dt>
								<dd>{stats.favourites}</dd>
							</div>
							<div>
								<dt>Top genre</dt>
								<dd className='gm-hud-genre'>{stats.genre}</dd>
							</div>
						</dl>
						<div className='gm-hud-bar' aria-hidden='true'>
							<span
								style={{
									width: `${!stats.total ? 0 : stats.completed ? Math.round((stats.completed / stats.total) * 100) : 100}%`,
								}}
							/>
						</div>
						<p className='gm-hud-foot'>
							{!stats.total
								? 'New game'
								: stats.completed
									? `${Math.round((stats.completed / stats.total) * 100)}% of the library completed`
									: `${stats.total} games in the save file`}
							<span className='gm-caret' aria-hidden='true' />
						</p>
					</aside>
				</div>
			</section>

			{/* ── Character select ─────────────────────────────────── */}
			<section className='gm-section' aria-labelledby='gm-select'>
				<div className='gm-shell'>
					<div className='gm-section-head reveal'>
						<span className='gm-section-num'>01</span>
						<h2 id='gm-select' className='gm-h2'>
							Select your character
						</h2>
						<span className='gm-section-line' />
					</div>

					<div className='gm-classes reveal-stagger'>
						{HOBBIES.map((h, i) => {
							const external = h.href.startsWith('http');
							return (
								<article
									key={h.key}
									className='gm-class reveal'
									data-reveal-delay={String(i * 0.06)}
								>
									<div className='gm-class-top'>
										<span className='gm-key'>{h.key}</span>
										<span className='gm-class-name'>{h.className}</span>
									</div>
									<span className='gm-glyph' aria-hidden='true'>
										{h.glyph}
									</span>
									<h3 className='gm-class-title'>{h.title}</h3>
									<p className='gm-class-line'>{h.line}</p>
									<dl className='gm-class-stats'>
										{h.stats.map(([k, v]) => (
											<div key={k}>
												<dt>{k}</dt>
												<dd>{v}</dd>
											</div>
										))}
									</dl>
									<Link
										href={h.href}
										className='gm-class-cta'
										{...(external
											? { target: '_blank', rel: 'noopener noreferrer' }
											: {})}
									>
										{h.cta}{' '}
										<span aria-hidden='true'>{external ? '↗' : '→'}</span>
									</Link>
								</article>
							);
						})}
					</div>
				</div>
			</section>

			{/* ── Library ──────────────────────────────────────────── */}
			<section id='library' className='gm-section' aria-labelledby='gm-lib'>
				<div className='gm-shell'>
					<div className='gm-section-head reveal'>
						<span className='gm-section-num'>02</span>
						<h2 id='gm-lib' className='gm-h2'>
							Game library <span className='gm-count'>{games.length}</span>
						</h2>
						<span className='gm-section-line' />
					</div>

					{highlights.length > 0 && (
						<ul className='gm-highlights reveal' aria-label='Ranks and mains'>
							{highlights.map((h) => (
								<li key={h.label + h.value} className='gm-highlight'>
									<span className='gm-highlight-label'>{h.label}</span>
									<span className='gm-highlight-value'>{h.value}</span>
									<span className='gm-highlight-game'>{h.game}</span>
								</li>
							))}
						</ul>
					)}

					{games.length > 0 && (
						<div className='gm-toolbar reveal'>
							{STATUSES_USED > 1 ? (
								<div
									className='gm-filters'
									role='group'
									aria-label='Filter games'
								>
									{FILTERS.filter((f) => f === 'all' || counts[f] > 0).map(
										(f) => (
											<button
												key={f}
												type='button'
												className='gm-filter'
												aria-pressed={filter === f}
												onClick={() => setFilter(f)}
											>
												{f === 'all' ? 'All' : STATUS_LABEL[f]}
												<span className='gm-filter-count'>{counts[f]}</span>
											</button>
										),
									)}
								</div>
							) : (
								<span />
							)}
							<label className='gm-sort'>
								<span>Sort</span>
								<select
									value={sort}
									onChange={(e) => setSort(e.target.value as Sort)}
								>
									{SORTS_USED.map((s) => (
										<option key={s.key} value={s.key}>
											{s.label}
										</option>
									))}
								</select>
							</label>
						</div>
					)}

					{games.length === 0 ? (
						<div className='gm-empty reveal'>
							<span className='gm-empty-cart' aria-hidden='true' />
							<p className='gm-empty-title'>Insert cartridge</p>
							<p className='gm-empty-line'>
								The library is loading — the games I&rsquo;ve played are on
								their way.
							</p>
						</div>
					) : (
						<ul className='gm-grid'>
							{shown.map((g) => (
								<li key={g.slug} className='gm-game'>
									<div className='gm-cover'>
										<Cover game={g} />
										{g.status !== 'played' && (
											<span className={`gm-status gm-status-${g.status}`}>
												{STATUS_LABEL[g.status]}
											</span>
										)}
										{g.favourite && (
											<span className='gm-fav' title='Favourite'>
												★
											</span>
										)}
									</div>
									<div className='gm-game-body'>
										<h3 className='gm-game-title'>{g.title}</h3>
										<p className='gm-game-meta'>
											{[g.platform, g.genres.join(', ')]
												.filter(Boolean)
												.join(' · ')}
										</p>
										{g.note && <p className='gm-game-note'>{g.note}</p>}
										<div className='gm-game-foot'>
											{typeof g.hours === 'number' && (
												<span className='gm-hours'>{g.hours} h</span>
											)}
											{g.year && <span className='gm-year'>{g.year}</span>}
											{typeof g.rating === 'number' && (
												<Pips value={g.rating} />
											)}
										</div>
									</div>
								</li>
							))}
						</ul>
					)}
				</div>
			</section>

			<p className='gm-hint'>
				<kbd>↑</kbd>
				<kbd>↑</kbd>
				<kbd>↓</kbd>
				<kbd>↓</kbd>
				<kbd>←</kbd>
				<kbd>→</kbd>
				<kbd>←</kbd>
				<kbd>→</kbd>
				<kbd>B</kbd>
				<kbd>A</kbd>
			</p>

			<div
				className='gm-toast'
				data-show={achievement}
				role='status'
				aria-live='polite'
			>
				<span className='gm-toast-icon' aria-hidden='true'>
					🏆
				</span>
				<span>
					<strong>Achievement unlocked</strong>
					<br />
					You know the code.
				</span>
			</div>
		</main>
	);
}
