'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useMemo } from 'react';
import Contact from '../components/contact';
import { type FilterKey, filters, workItems } from './constants';
import './work.css';
import { filterWorkItems, sortWorkItems } from './order';
import WorkFilters from './work-filters';
import WorkGrid from './work-grid';
import WorkHeader from './work-header';

const FILTER_KEYS: FilterKey[] = filters.map((f) => f.key);

/** /work opens on All: every project, professional and personal. */
const DEFAULT_FILTER: FilterKey = 'all';

const isFilterKey = (value: string | null): value is FilterKey =>
	FILTER_KEYS.includes(value as FilterKey);

/** Older ?filter= values still land somewhere sensible. */
const LEGACY_KEYS: Record<string, FilterKey> = {
	ai: 'professional',
	silicon: 'professional',
	product: 'professional',
	engineering: 'personal',
	prototypes: 'personal',
	others: 'personal',
};

function WorkPageInner() {
	const router = useRouter();
	const searchParams = useSearchParams();

	// The URL is the single source of truth. The home page's "+n" rows deep-link
	// straight in, so a pasted link and a click have to land in exactly the same
	// state. `?domain=` is read only as a fallback, for links that predate the
	// flat row.
	const filterParam = searchParams.get('filter');
	const domainParam = searchParams.get('domain');

	const activeFilter: FilterKey = isFilterKey(filterParam)
		? filterParam
		: (LEGACY_KEYS[filterParam ?? ''] ??
			LEGACY_KEYS[domainParam ?? ''] ??
			DEFAULT_FILTER);

	const setFilterWithUrl = (filter: FilterKey) => {
		const params = new URLSearchParams(searchParams.toString());
		if (filter === DEFAULT_FILTER) {
			params.delete('filter');
		} else {
			params.set('filter', filter);
		}
		// The old sub-level param would otherwise fight the click.
		params.delete('domain');
		router.replace(`?${params.toString()}`, { scroll: false });
	};

	// One sort and one filter, shared with the home page's Selected work
	// section (app/work/order.ts) so both number a shelf the same way.
	const sortedItems = useMemo(() => sortWorkItems(workItems), []);
	const filteredItems = useMemo(
		() => filterWorkItems(sortedItems, activeFilter),
		[activeFilter, sortedItems],
	);

	return (
		<div className='work-page'>
			<WorkHeader
				activeFilter={activeFilter}
				filters={
					<WorkFilters
						activeFilter={activeFilter}
						setActiveFilter={setFilterWithUrl}
					/>
				}
			/>
			<div className='work-content-wrap'>
				<div className='work-section-divider'>
					<span className='work-section-divider-text'>
						PROJECTS · {filteredItems.length}
					</span>
					<div className='work-section-divider-line'></div>
				</div>
				{filteredItems.length > 0 ? (
					<WorkGrid
						items={filteredItems}
						gridColumns={3}
						filter={activeFilter === 'all' ? undefined : activeFilter}
					/>
				) : (
					<p className='work-empty'>Projects coming soon.</p>
				)}
			</div>
			<Contact />
		</div>
	);
}

export default function WorkPage() {
	return (
		<Suspense fallback={<div className='work-page' />}>
			<WorkPageInner />
		</Suspense>
	);
}
