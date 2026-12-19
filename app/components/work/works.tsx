import fs from 'node:fs';
import path from 'node:path';
import type { CaseStudyV2 } from '../../work/[slug]/case-study-types';
import { workItems } from '../../work/constants';
import { WORK_STATUSES } from '../../work/status';
import type { WorkItem } from '../../work/types';
import WorkHighlights, { type HighlightCardData } from './work-highlights';
import { sortWorkItems } from '../../work/order';
import {
	FEATURED_COUNT,
	FEATURED_SLUGS,
	METRICS_PER_CARD,
} from './workHighlights';

const V2_PATH = path.join(process.cwd(), 'data', 'case-studies-v2.json');

/** The same file, read the same way, as /work/[slug] reads it. */
function readCaseStudies(): Record<string, CaseStudyV2> {
	return JSON.parse(fs.readFileSync(V2_PATH, 'utf-8'));
}

/** The case study's own metrics block — the numbers its outcomes section shows. */
function metricsOf(study: CaseStudyV2, slug: string) {
	for (const section of study.sections) {
		for (const block of section.blocks ?? []) {
			if (block.kind === 'metrics') return block.items;
		}
	}
	throw new Error(`Case study ${slug} has no metrics block for the home slide`);
}

/**
 * One slide, built entirely from what the work page already holds.
 * A field the work page lacks is a build error, not a blank on the slide.
 */
function cardFor(
	item: WorkItem,
	studies: Record<string, CaseStudyV2>,
): HighlightCardData {
	const slug = item.slug as string;
	const study = studies[slug];
	if (!study) {
		throw new Error(`Featured work item ${slug} has no v2 case study`);
	}

	return {
		slug,
		title: item.title,
		outcome: item.outcome,
		company: item.company,
		domain: item.domain,
		demoUrl: item.demoUrl,
		image: item.image,
		color: item.color,
		badge: item.status ? WORK_STATUSES[item.status] : null,
		metrics: metricsOf(study, slug)
			.slice(0, METRICS_PER_CARD)
			.map((m) => ({
				value: m.value,
				sub: m.sub,
				label: m.label,
				countUp: /^\d+$/.test(m.value) ? Number(m.value) : undefined,
			})),
		summary: study.summary,
		role: study.meta.role,
		stage: study.meta.stage,
	};
}

/**
 * Server half of the Selected work section: every slide is derived here,
 * at build time, and handed down as plain values. Neither data file
 * reaches the client bundle.
 */
export default function Works() {
	const studies = readCaseStudies();
	const slugs =
		FEATURED_SLUGS.length > 0
			? FEATURED_SLUGS
			: sortWorkItems(workItems)
					.map((w) => w.slug)
					.filter((slug): slug is string => !!slug && !!studies[slug])
					.slice(0, FEATURED_COUNT);
	const cards = slugs.map((slug) => {
		const item = workItems.find((w) => w.slug === slug);
		if (!item) throw new Error(`Featured slug ${slug} is not a work item`);
		return cardFor(item, studies);
	});

	return <WorkHighlights cards={cards} />;
}
