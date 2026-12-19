/**
 * The game library on /hobby.
 *
 * Add a game by adding one object to `games`. Only `slug`, `title`,
 * `genres` and `status` are required; the page works out the
 * stats (games, completed, hours, top genre) from this list.
 *
 * Each card draws its cover from the title, so no images are needed.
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
		title: 'Valorant',
		genres: ['Tactical shooter'],
		status: 'played',
		platform: 'PC',
		favourite: true,
		note: 'Peak rank: Platinum. Main: Chamber.',
	},
	{
		slug: 'call-of-duty-mobile',
		title: 'Call of Duty: Mobile',
		genres: ['Shooter', 'Battle royale'],
		status: 'played',
		platform: 'Mobile',
		favourite: true,
		note: 'Ranked in the global top 10,000 in 2025.',
	},
	{
		slug: 'dota-2',
		title: 'Dota 2',
		genres: ['MOBA'],
		status: 'played',
		platform: 'PC',
		favourite: true,
		note: 'Main: Phantom Assassin.',
	},
	{
		slug: 'jurassic-world-evolution-2',
		title: 'Jurassic World Evolution 2',
		genres: ['Management sim'],
		status: 'played',
	},
	{
		slug: 'palworld',
		title: 'Palworld',
		genres: ['Survival', 'Open world'],
		status: 'played',
	},
	{
		slug: 'a-plague-tale',
		title: 'A Plague Tale',
		genres: ['Stealth', 'Adventure'],
		status: 'played',
	},
	{
		slug: 'fifa',
		title: 'FIFA',
		genres: ['Sports', 'Football'],
		status: 'played',
	},
	{
		slug: 'wwe-2k24',
		title: 'WWE 2K24',
		genres: ['Sports', 'Wrestling'],
		status: 'played',
	},
	{
		slug: 'wwe-2k25',
		title: 'WWE 2K25',
		genres: ['Sports', 'Wrestling'],
		status: 'played',
	},
	{
		slug: 'wwe-2k26',
		title: 'WWE 2K26',
		genres: ['Sports', 'Wrestling'],
		status: 'played',
	},
	{
		slug: 'deathloop',
		title: 'Deathloop',
		genres: ['Shooter', 'Immersive sim'],
		status: 'played',
	},
	{
		slug: 'delta-force',
		title: 'Delta Force',
		genres: ['Tactical shooter'],
		status: 'played',
	},
	{
		slug: 'age-of-empires',
		title: 'Age of Empires',
		genres: ['Real-time strategy'],
		status: 'played',
		platform: 'PC',
	},
	{
		slug: 'tomb-raider-2013',
		title: 'Tomb Raider',
		genres: ['Action adventure'],
		status: 'played',
	},
	{
		slug: 'rise-of-the-tomb-raider',
		title: 'Rise of the Tomb Raider',
		genres: ['Action adventure'],
		status: 'played',
	},
	{
		slug: 'shadow-of-the-tomb-raider',
		title: 'Shadow of the Tomb Raider',
		genres: ['Action adventure'],
		status: 'played',
	},
	{
		slug: 'far-cry-3',
		title: 'Far Cry 3',
		genres: ['Shooter', 'Open world'],
		status: 'played',
	},
	{
		slug: 'far-cry-5',
		title: 'Far Cry 5',
		genres: ['Shooter', 'Open world'],
		status: 'played',
	},
	{
		slug: 'where-winds-meet',
		title: 'Where Winds Meet',
		genres: ['Action RPG', 'Open world'],
		status: 'played',
	},
	{
		slug: 'world-war-z',
		title: 'World War Z',
		genres: ['Shooter', 'Co-op'],
		status: 'played',
	},
	{
		slug: 'horizon-zero-dawn',
		title: 'Horizon Zero Dawn',
		genres: ['Action RPG', 'Open world'],
		status: 'played',
	},
	{
		slug: 'horizon-forbidden-west',
		title: 'Horizon Forbidden West',
		genres: ['Action RPG', 'Open world'],
		status: 'played',
	},
	{
		slug: 'elden-ring',
		title: 'Elden Ring',
		genres: ['Action RPG', 'Soulslike'],
		status: 'played',
	},
	{
		slug: 'there-is-no-game',
		title: 'There Is No Game',
		genres: ['Puzzle', 'Comedy'],
		status: 'played',
	},
	{
		slug: 'schedule-i',
		title: 'Schedule I',
		genres: ['Simulation', 'Co-op'],
		status: 'played',
	},
	{
		slug: 'genshin-impact',
		title: 'Genshin Impact',
		genres: ['Action RPG', 'Open world'],
		status: 'played',
	},
	{
		slug: 'subnautica',
		title: 'Subnautica',
		genres: ['Survival', 'Exploration'],
		status: 'played',
	},
	{
		slug: 'pragmata',
		title: 'Pragmata',
		genres: ['Action adventure', 'Sci-fi'],
		status: 'played',
	},
	{
		slug: 'resident-evil-village',
		title: 'Resident Evil Village',
		genres: ['Survival horror'],
		status: 'played',
	},
	{
		slug: 'rocket-league',
		title: 'Rocket League',
		genres: ['Sports', 'Vehicular'],
		status: 'played',
	},
	{
		slug: 'fortnite',
		title: 'Fortnite',
		genres: ['Shooter', 'Battle royale'],
		status: 'played',
	},
	{
		slug: 'god-of-war-2018',
		title: 'God of War',
		genres: ['Action adventure'],
		status: 'played',
	},
	{
		slug: 'god-of-war-ragnarok',
		title: 'God of War Ragnarök',
		genres: ['Action adventure'],
		status: 'played',
	},
	{
		slug: 'forza-horizon-5',
		title: 'Forza Horizon 5',
		genres: ['Racing', 'Open world'],
		status: 'played',
	},
	{
		slug: 'gta-5',
		title: 'Grand Theft Auto V',
		genres: ['Action adventure', 'Open world'],
		status: 'played',
	},
	{
		slug: 'counter-strike-2',
		title: 'Counter-Strike 2',
		genres: ['Tactical shooter'],
		status: 'played',
		platform: 'PC',
	},
	{
		slug: 'tekken-7',
		title: 'Tekken 7',
		genres: ['Fighting'],
		status: 'played',
	},
	{
		slug: 'tekken-8',
		title: 'Tekken 8',
		genres: ['Fighting'],
		status: 'played',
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
