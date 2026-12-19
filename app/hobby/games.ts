/**
 * The game library on /hobby.
 *
 * Add a game by adding one object to `games`. Only `slug`, `title`,
 * `genres` and `status` are required; the page works out the
 * stats (games, completed, hours, top genre) from this list.
 *
 * Covers go in /public/static/images/games/ — put the file name in `cover`,
 * e.g. cover: 'elden-ring.jpg'. Portrait images (3:4, like a box cover)
 * look best. Without a cover the card draws one from the title.
 *
 * Example:
 *
 * {
 *   slug: 'elden-ring',
 *   title: 'Elden Ring',
 *   platform: 'PC',
 *   genres: ['Action RPG', 'Open world'],
 *   status: 'completed',
 *   hours: 120,
 *   rating: 5,
 *   year: '2024',
 *   cover: 'elden-ring.jpg',
 *   note: 'Died 400 times to one boss. Worth it.',
 *   favourite: true,
 * },
 */

export type GameStatus =
	| 'played'
	| 'playing'
	| 'completed'
	| 'backlog'
	| 'dropped';

export interface Game {
	/** Unique, lowercase-with-dashes. */
	slug: string;
	title: string;
	/** PC, PS5, Xbox, Switch, Mobile… Leave out if you'd rather not say. */
	platform?: string;
	genres: string[];
	status: GameStatus;
	/** Hours played. */
	hours?: number;
	/** Out of 5. */
	rating?: number;
	/** The year you played it. */
	year?: string;
	/** File name under /public/static/images/games/. */
	cover?: string;
	/** One or two lines: what the game was like for you. */
	note?: string;
	/** Shows a star on the card and puts it first. */
	favourite?: boolean;
}

export const STATUS_LABEL: Record<GameStatus, string> = {
	played: 'Played',
	playing: 'Now playing',
	completed: 'Completed',
	backlog: 'Backlog',
	dropped: 'Dropped',
};

/** Order here is the order on the page; favourites float to the top. */
export const games: Game[] = [
	{
		slug: 'valorant',
		cover: 'valorant-v2.jpg',
		title: 'Valorant',
		genres: ['Tactical shooter'],
		status: 'played',
		platform: 'PC',
		favourite: true,
		note: 'Peak rank: Platinum. Main: Chamber.',
	},
	{
		slug: 'call-of-duty-mobile',
		cover: 'call-of-duty-mobile.jpg',
		title: 'Call of Duty: Mobile',
		genres: ['Shooter', 'Battle royale'],
		status: 'played',
		platform: 'Mobile',
		favourite: true,
		note: 'Ranked in the global top 10,000 in 2025.',
	},
	{
		slug: 'dota-2',
		cover: 'dota-2.jpg',
		title: 'Dota 2',
		genres: ['MOBA'],
		status: 'played',
		platform: 'PC',
		favourite: true,
		note: 'Main: Phantom Assassin.',
	},
	{
		slug: 'jurassic-world-evolution-2',
		cover: 'jurassic-world-evolution-2.jpg',
		title: 'Jurassic World Evolution 2',
		genres: ['Management sim'],
		status: 'played',
	},
	{
		slug: 'palworld',
		cover: 'palworld.jpg',
		title: 'Palworld',
		genres: ['Survival', 'Open world'],
		status: 'played',
	},
	{
		slug: 'a-plague-tale',
		cover: 'a-plague-tale.jpg',
		title: 'A Plague Tale',
		genres: ['Stealth', 'Adventure'],
		status: 'played',
	},
	{
		slug: 'fifa',
		cover: 'fifa.jpg',
		title: 'FIFA',
		genres: ['Sports', 'Football'],
		status: 'played',
	},
	{
		slug: 'wwe-2k24',
		cover: 'wwe-2k24.jpg',
		title: 'WWE 2K24',
		genres: ['Sports', 'Wrestling'],
		status: 'played',
	},
	{
		slug: 'wwe-2k25',
		cover: 'wwe-2k25.jpg',
		title: 'WWE 2K25',
		genres: ['Sports', 'Wrestling'],
		status: 'played',
	},
	{
		slug: 'wwe-2k26',
		cover: 'wwe-2k26.jpg',
		title: 'WWE 2K26',
		genres: ['Sports', 'Wrestling'],
		status: 'played',
	},
	{
		slug: 'deathloop',
		cover: 'deathloop.jpg',
		title: 'Deathloop',
		genres: ['Shooter', 'Immersive sim'],
		status: 'played',
	},
	{
		slug: 'delta-force',
		cover: 'delta-force.jpg',
		title: 'Delta Force',
		genres: ['Tactical shooter'],
		status: 'played',
	},
	{
		slug: 'age-of-empires',
		cover: 'age-of-empires.jpg',
		title: 'Age of Empires',
		genres: ['Real-time strategy'],
		status: 'played',
		platform: 'PC',
	},
	{
		slug: 'tomb-raider-2013',
		cover: 'tomb-raider-2013.jpg',
		title: 'Tomb Raider',
		genres: ['Action adventure'],
		status: 'played',
	},
	{
		slug: 'rise-of-the-tomb-raider',
		cover: 'rise-of-the-tomb-raider.jpg',
		title: 'Rise of the Tomb Raider',
		genres: ['Action adventure'],
		status: 'played',
	},
	{
		slug: 'shadow-of-the-tomb-raider',
		cover: 'shadow-of-the-tomb-raider.jpg',
		title: 'Shadow of the Tomb Raider',
		genres: ['Action adventure'],
		status: 'played',
	},
	{
		slug: 'far-cry-3',
		cover: 'far-cry-3.jpg',
		title: 'Far Cry 3',
		genres: ['Shooter', 'Open world'],
		status: 'played',
	},
	{
		slug: 'far-cry-5',
		cover: 'far-cry-5.jpg',
		title: 'Far Cry 5',
		genres: ['Shooter', 'Open world'],
		status: 'played',
	},
	{
		slug: 'where-winds-meet',
		cover: 'where-winds-meet.jpg',
		title: 'Where Winds Meet',
		genres: ['Action RPG', 'Open world'],
		status: 'played',
	},
	{
		slug: 'world-war-z',
		cover: 'world-war-z.jpg',
		title: 'World War Z',
		genres: ['Shooter', 'Co-op'],
		status: 'played',
	},
	{
		slug: 'horizon-zero-dawn',
		cover: 'horizon-zero-dawn.jpg',
		title: 'Horizon Zero Dawn',
		genres: ['Action RPG', 'Open world'],
		status: 'played',
	},
	{
		slug: 'horizon-forbidden-west',
		cover: 'horizon-forbidden-west.jpg',
		title: 'Horizon Forbidden West',
		genres: ['Action RPG', 'Open world'],
		status: 'played',
	},
	{
		slug: 'elden-ring',
		title: 'Elden Ring',
		cover: 'elden-ring.jpg',
		genres: ['Action RPG', 'Soulslike'],
		status: 'played',
	},
	{
		slug: 'there-is-no-game',
		cover: 'there-is-no-game.jpg',
		title: 'There Is No Game',
		genres: ['Puzzle', 'Comedy'],
		status: 'played',
	},
	{
		slug: 'schedule-i',
		cover: 'schedule-i.jpg',
		title: 'Schedule I',
		genres: ['Simulation', 'Co-op'],
		status: 'played',
	},
	{
		slug: 'genshin-impact',
		title: 'Genshin Impact',
		genres: ['Action RPG', 'Open world'],
		status: 'played',
		cover: 'genshin-impact.jpg',
	},
	{
		slug: 'subnautica',
		title: 'Subnautica',
		genres: ['Survival', 'Exploration'],
		status: 'played',
		cover: 'subnautica.jpg',
	},
	{
		slug: 'pragmata',
		title: 'Pragmata',
		genres: ['Action adventure', 'Sci-fi'],
		status: 'played',
		cover: 'pragmata.jpg',
	},
	{
		slug: 'resident-evil-village',
		title: 'Resident Evil Village',
		genres: ['Survival horror'],
		status: 'played',
		cover: 'resident-evil-village.jpg',
	},
	{
		slug: 'rocket-league',
		title: 'Rocket League',
		genres: ['Sports', 'Vehicular'],
		status: 'played',
		cover: 'rocket-league.jpg',
	},
	{
		slug: 'fortnite',
		title: 'Fortnite',
		genres: ['Shooter', 'Battle royale'],
		status: 'played',
		cover: 'fortnite-v2.jpg',
	},
	{
		slug: 'god-of-war-2018',
		title: 'God of War',
		genres: ['Action adventure'],
		status: 'played',
		cover: 'god-of-war-2018.jpg',
	},
	{
		slug: 'god-of-war-ragnarok',
		title: 'God of War Ragnarök',
		genres: ['Action adventure'],
		status: 'played',
		cover: 'god-of-war-ragnarok.jpg',
	},
	{
		slug: 'forza-horizon-5',
		title: 'Forza Horizon 5',
		genres: ['Racing', 'Open world'],
		status: 'played',
		cover: 'forza-horizon-5.jpg',
	},
	{
		slug: 'gta-5',
		title: 'Grand Theft Auto V',
		genres: ['Action adventure', 'Open world'],
		status: 'played',
		cover: 'gta-5.jpg',
	},
	{
		slug: 'counter-strike-2',
		title: 'Counter-Strike 2',
		genres: ['Tactical shooter'],
		status: 'played',
		cover: 'counter-strike-2.jpg',
		platform: 'PC',
	},
	{
		slug: 'tekken-7',
		title: 'Tekken 7',
		genres: ['Fighting'],
		status: 'played',
		cover: 'tekken-7.jpg',
	},
	{
		slug: 'tekken-8',
		title: 'Tekken 8',
		genres: ['Fighting'],
		status: 'played',
		cover: 'tekken-8.jpg',
	},
];

/** Ranks and mains, shown as a strip above the library. */
export interface Highlight {
	label: string;
	value: string;
	game: string;
}

export const highlights: Highlight[] = [
	{
		label: 'Global rank',
		value: 'Top 10,000',
		game: 'Call of Duty: Mobile · 2025',
	},
	{ label: 'Peak rank', value: 'Platinum', game: 'Valorant' },
	{ label: 'Main', value: 'Chamber', game: 'Valorant' },
	{ label: 'Main', value: 'Phantom Assassin', game: 'Dota 2' },
];
