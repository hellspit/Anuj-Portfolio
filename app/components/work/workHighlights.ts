/**
 * Home-page Selected work — which pieces of work the carousel shows.
 *
 * Nothing on a slide is typed here. Every slide is built in works.tsx at
 * build time from the work item in app/work/constants.ts (title, outcome,
 * company, domain, image, status, demo link) and its case study in
 * data/case-studies-v2.json (the numbers, the summary, the role and stage).
 * The home page therefore cannot say anything the work page does not.
 */

/**
 * The slides, in order. Each slug needs a work item and a v2 case study.
 * Leave it empty to show the first FEATURED_COUNT work items (in /work's
 * order) that have a case study. With none, the section is hidden.
 */
export const FEATURED_SLUGS: string[] = [
	'ixana-wiki-knowledge-search',
	'ixana-wiki-pmo-task-chat',
	'sih-air-pollution-forecasting',
];

export const FEATURED_COUNT = 3;

/** How many of the case study's numbers fit on a slide. */
export const METRICS_PER_CARD = 3;

/** How long each slide stays before the carousel moves on, in ms. */
export const ROTATE_MS = 6000;
