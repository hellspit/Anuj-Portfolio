import type { ExperienceItem } from './types';

export const experienceItems: ExperienceItem[] = [
	{
		title: 'Software Development Engineer (SDE-1)',
		company: 'Ixana',
		location: '',
		services: 'Multi-agent LLM systems, RAG, AI agents, automation',
		year: '2025',
		startDate: 'Oct 2025',
		endDate: 'present',
		src: 'logo-ixana.png',
		color: '#1e3a8a',
		url: 'https://ixana.ai',
		categories: ['professional'],
		description:
			'Built Ixana Wiki, an internal RAG knowledge platform used by 160+ employees daily; architected a multi-agent LLM product planning system; developed a ClickUp AI agent, team-operations automations and an AI invoice pipeline; deployed services on AWS EC2 with Docker and PostgreSQL.',
	},
	{
		title: 'Full Stack Web Developer (Intern)',
		company: 'Day and Night Space Foundation',
		location: 'Remote',
		services: 'Next.js, FastAPI, REST APIs, CI/CD',
		year: '2025',
		startDate: 'Mar 2025',
		endDate: 'Jun 2025',
		src: 'logo-dnsf.png',
		color: '#334155',
		url: '/experience',
		categories: ['professional'],
		description:
			'Launched a full-stack Next.js/FastAPI web app (+35% user engagement), cut page load time by 25%, and set up GitHub Actions CI pipelines in a 5+ member Agile team.',
	},
	{
		title: 'Placement Coordinator',
		company: 'IIIT Kalyani',
		location: 'Kalyani, West Bengal',
		services: 'Recruiter liaison, campus placement drives',
		year: '2025',
		startDate: 'Feb 2025',
		endDate: 'Jun 2025',
		src: 'logo-iiitk.png',
		color: '#9a3412',
		url: 'https://iiitkalyani.ac.in',
		categories: ['leadership'],
		description:
			'Liaised with recruiters and organized campus placement drives.',
	},
	{
		title: 'Bachelor of Technology',
		company: 'Indian Institute of Information Technology Kalyani',
		location: 'Kalyani, West Bengal',
		services: 'CGPA 7.86',
		year: '2022',
		startDate: '2022',
		endDate: '2026',
		src: 'logo-iiitk.png',
		color: '#7f1d1d',
		url: 'https://iiitkalyani.ac.in',
		categories: ['education'],
	},
];

export const filters = [
	{ key: 'all', label: 'All' },
	{ key: 'professional', label: 'Professional Experience' },
	{ key: 'leadership', label: 'Leadership' },
	{ key: 'education', label: 'Education' },
] as const;

export type FilterKey = (typeof filters)[number]['key'];
