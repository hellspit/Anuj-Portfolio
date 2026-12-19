import type { FilterKey } from './constants';
import { WORK_STATUS_ORDER } from './status';
import type { WorkItem } from './types';

/**
 * The one order every view of the work reads in. The /work grid renders
 * it directly, and the home page's Selected work section checks its
 * highlights against it, so the two can never number the same shelf
 * differently.
 *
 * Status group first (production → internal → customer-testing →
 * prototype → research), then the hand-set `order` inside the group,
 * then newest start year, then file order in constants.ts.
 */
export function sortWorkItems(items: WorkItem[]): WorkItem[] {
	const withIndex = items.map((item, index) => ({ item, index }));

	withIndex.sort((a, b) => {
		const aStatus = a.item.status || 'none';
		const bStatus = b.item.status || 'none';

		const aStatusRank = WORK_STATUS_ORDER[aStatus];
		const bStatusRank = WORK_STATUS_ORDER[bStatus];

		if (aStatusRank !== bStatusRank) {
			return aStatusRank - bStatusRank;
		}

		// An explicit order beats the year heuristic inside a group.
		const aOrder = a.item.order ?? Number.POSITIVE_INFINITY;
		const bOrder = b.item.order ?? Number.POSITIVE_INFINITY;
		if (aOrder !== bOrder) {
			return aOrder - bOrder;
		}

		const aYear = Number.parseInt(a.item.year.replace(/\D/g, ''), 10) || 0;
		const bYear = Number.parseInt(b.item.year.replace(/\D/g, ''), 10) || 0;

		if (aYear !== bYear) {
			return bYear - aYear;
		}

		return a.index - b.index;
	});

	return withIndex.map((w) => w.item);
}

/**
 * The best work, shown first on /work's All view, in this order. Everything
 * else follows under "More projects". Keep it to five or six.
 */
export const SELECTED_SLUGS: string[] = [
	'ixana-wiki-knowledge-search',
	'ixana-wiki-pmo-task-chat',
	'ixana-wiki-project-radar',
	'ixana-interview-booking',
	'sih-air-pollution-forecasting',
	'eeg-anomaly-detection-epilepsy',
];

/** Splits a list into the selected items (in SELECTED_SLUGS order) and the rest. */
export function splitSelected(items: WorkItem[]): {
	selected: WorkItem[];
	rest: WorkItem[];
} {
	const selected = SELECTED_SLUGS.map((slug) =>
		items.find((w) => w.slug === slug),
	).filter((w): w is WorkItem => !!w);
	const picked = new Set(selected);
	return { selected, rest: items.filter((w) => !picked.has(w)) };
}

/**
 * Companies I have worked for. Anything under one of these is
 * Professional work; everything else (personal projects, research,
 * hackathons) is Personal work.
 */
const EMPLOYERS = new Set<string>([
	'Ixana',
	'Day and Night Space Foundation',
	'Maya Car Rental (freelance)',
]);

export function isPersonal(item: WorkItem): boolean {
	return !EMPLOYERS.has(item.company.trim());
}

/** The slice of the work each filter pill shows. */
export function filterWorkItems(
	items: WorkItem[],
	filter: FilterKey,
): WorkItem[] {
	const shown = items.filter((w) => !w.programHead);
	if (filter === 'all') return shown;
	return filter === 'personal'
		? shown.filter(isPersonal)
		: shown.filter((w) => !isPersonal(w));
}
