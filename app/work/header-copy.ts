import type { FilterKey } from './constants';

/**
 * Header copy per filter pill. The two lines under the H1 change with the
 * active filter so the header describes the slice of work on screen, not
 * the whole catalogue.
 *
 * `subline` is the one-sentence description. `stack` is the keyword line
 * of tools and skills for that slice.
 */
export interface HeaderCopy {
	subline: string;
	stack: string[];
}

export const HEADER_COPY: Record<FilterKey, HeaderCopy> = {
	all: {
		subline:
			'Everything I have built — AI tools and automation at work, and personal projects from quantum simulation to 3D in the browser.',
		stack: [
			'Python',
			'TypeScript',
			'Next.js',
			'React',
			'FastAPI',
			'PostgreSQL',
			'RAG',
			'LLMs',
			'Three.js',
			'TensorFlow',
			'AWS',
		],
	},
	professional: {
		subline:
			'RAG platforms, multi-agent LLM systems, AI agents, automation and full-stack web apps built at work.',
		stack: [
			'Python',
			'TypeScript',
			'Next.js',
			'FastAPI',
			'PostgreSQL',
			'pgvector',
			'RAG',
			'Multi-agent LLMs',
			'n8n',
			'AWS',
			'Docker',
		],
	},
	personal: {
		subline: 'Projects I build on my own — the code is on GitHub.',
		stack: [
			'Python',
			'TypeScript',
			'Next.js',
			'React',
			'FastAPI',
			'TensorFlow',
			'NumPy',
		],
	},
};
