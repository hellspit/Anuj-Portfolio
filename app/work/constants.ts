import type { WorkItem } from './types';

/**
 * Status system — the ONLY valid values are the five below plus `null`.
 * Colour encodes how far the work went, not what kind of thing it is,
 * so there are three colour families across five statuses.
 *
 * Adding a sixth status should be a one-line change here, not a hunt
 * through components. Both the grid badge and the case-study badge read
 * from this object.
 */
export const STATUS_CONFIG: Record<
	NonNullable<WorkItem['status']>,
	{ label: string; colorClass: string }
> = {
	production: { label: 'In production', colorClass: 'status-green' },
	development: { label: 'In development', colorClass: 'status-amber' },
	internal: { label: 'Shipped internally', colorClass: 'status-green' },
	'customer-testing': {
		label: 'In customer testing',
		colorClass: 'status-amber',
	},
	prototype: { label: 'Prototype', colorClass: 'status-muted' },
	research: { label: 'Research', colorClass: 'status-muted' },
};

/**
 * Grid sort order. Because every card is the same size, sort carries the
 * hierarchy: status group first, newest year first inside each group,
 * then data-file order so it can be hand-tuned. Applies in every filter view.
 */
export const STATUS_ORDER: Record<string, number> = {
	production: 1,
	development: 1,
	internal: 2,
	'customer-testing': 3,
	prototype: 4,
	research: 5,
	null: 6,
};

export const workItems: WorkItem[] = [
	{
		slug: 'ixana-interview-booking',
		title: 'Ixana Interview Booking',
		company: 'Ixana',
		year: '2026',
		domain: 'Recruiting tools',
		category: 'product',
		status: 'development',
		order: 8,
		outcome:
			'Private, single-use interview booking links on top of Microsoft Bookings, with Teams meetings, reschedules and a full audit log.',
		image: 'interview-booking-shot.png',
	},
	{
		slug: 'clickup-gantt-dashboard',
		title: 'ClickUp Gantt & Bandwidth Dashboard',
		company: 'Ixana',
		year: '2026',
		domain: 'Project analytics',
		category: 'product',
		status: 'development',
		order: 9,
		outcome:
			'A ClickUp dashboard with Gantt, list, status and bandwidth views per person, team or project, plus AI summaries of why a task is late.',
		image: 'clickup-gantt-shot.png',
		href: 'https://github.com/AnujDubey667/click-up-gantt',
	},
	{
		slug: 'shipment-request-form',
		title: 'Shipment Request Form',
		company: 'Ixana',
		year: '2026',
		domain: 'Operations',
		category: 'product',
		status: 'development',
		order: 11,
		outcome:
			'A shipment request form that writes straight into a SharePoint list through Microsoft Graph, replacing an n8n webhook.',
		image: 'shipment-form.png',
	},
	{
		slug: 'sih-air-pollution-forecasting',
		title: 'Air Pollution Forecasting for Delhi — SIH 2025',
		company: 'Smart India Hackathon 2025',
		year: '2025',
		domain: 'Machine learning',
		category: 'product',
		status: 'prototype',
		order: 1,
		outcome:
			'Short-term (24–48 hour) O₃ and NO₂ forecasts for 7 Delhi monitoring sites, served through a FastAPI backend with live WAQI data.',
		image: 'sih-air-quality.png',
		href: 'https://github.com/hellspit/Sih-ai-ml-work',
	},
	{
		slug: 'maya-car-rental',
		title: 'Maya Car Rental',
		company: 'Maya Car Rental (freelance)',
		year: '2026',
		domain: 'Full-stack web',
		category: 'product',
		status: 'production',
		order: 8,
		outcome:
			'Freelance build for a Lucknow car rental: a live website where visitors browse the fleet and request a quote, and an admin where staff confirm availability and price.',
		image: 'maya-car-rental-shot.png',
		demoUrl: 'https://www.mayacarrentals.in/',
	},
	{
		slug: 'quantum-gate-simulator',
		title: 'Quantum Gate Simulator',
		company: 'Personal',
		year: '2026',
		domain: 'Simulation',
		category: 'product',
		status: 'prototype',
		order: 2,
		outcome:
			'An interactive quantum circuit simulator: place gates on wires, run an exact state-vector simulation, and see probabilities, measurements and live 3D Bloch spheres.',
		image: 'quantum-gate-simulator-shot.png',
		href: 'https://github.com/hellspit/Quantum-Gate-Simulator',
	},
	{
		slug: 'vesper-3d-church',
		title: 'Vesper III — 3D Church in the Browser',
		company: 'Personal',
		year: '2026',
		domain: '3D web',
		category: 'product',
		status: 'prototype',
		order: 3,
		outcome:
			'An explorable Gothic church at night, rendered entirely in the browser with Three.js — rain, fog, thunder, footsteps and a portfolio inside.',
		image: 'vesper-church-shot.png',
		href: 'https://github.com/hellspit/chruch',
		demoUrl: 'https://chruch-zeta.vercel.app',
	},
	{
		slug: 'mood-pixel-brave-theme',
		title: 'Mood & Day Pixel Theme — Brave Extension',
		company: 'Personal',
		year: '2026',
		domain: 'Browser extension',
		category: 'product',
		status: 'prototype',
		order: 4,
		outcome:
			'A Manifest V3 new-tab extension with 50 pixel-art animations and 12 pixel pets that react to each other, to the page and to the music you play.',
		image: 'brave-pixel-theme-shot.png',
		href: 'https://github.com/hellspit/brave-mood-pixel-theme',
	},
	{
		slug: 'google-outlook-calendar-sync',
		title: 'Google ↔ Outlook Calendar Sync',
		company: 'Personal',
		year: '2026',
		domain: 'Integrations',
		category: 'product',
		status: 'prototype',
		order: 5,
		outcome:
			'Two-way sync between Google Calendar and Microsoft Outlook, with a mobile app, push webhooks and a serverless AWS backend.',
		image: 'calendar-sync.png',
		href: 'https://github.com/hellspit/Calender-sync-',
	},
	{
		slug: 'nemo-local-voice-assistant',
		title: 'Nemo — Local Voice Assistant',
		company: 'Personal',
		year: '2026',
		domain: 'AI agents',
		category: 'product',
		status: 'prototype',
		order: 6,
		outcome:
			'A personal voice assistant that runs on a local LLM through Ollama and can find and open files, launch apps and report system usage.',
		image: 'voice-assistant.png',
		href: 'https://github.com/hellspit/voice-assistance',
	},
	{
		slug: 'empathy-engine-emotional-tts',
		title: 'The Empathy Engine — Emotional Text-to-Speech',
		company: 'Personal',
		year: '2025',
		domain: 'NLP · Speech',
		category: 'product',
		status: 'prototype',
		order: 7,
		outcome:
			'Text-to-speech that detects the emotion in the text and changes the voice’s rate, pitch and volume to match.',
		image: 'empathy-engine.png',
		href: 'https://github.com/hellspit/empthy',
	},
	{
		slug: 'voting-web-app',
		title: 'Voting Web App',
		company: 'Personal',
		year: '2025',
		domain: 'Full-stack web',
		category: 'product',
		status: 'prototype',
		order: 8,
		outcome:
			'Create a poll, share it, vote, and see the results — a Next.js frontend with a FastAPI and Supabase backend.',
		image: 'voting-app-shot.png',
		href: 'https://github.com/hellspit/voting-web-app-',
		demoUrl: 'https://voting-web-app-seven.vercel.app',
	},
	{
		slug: 'solar-system-portfolio',
		title: 'Solar System Portfolio',
		company: 'Personal',
		year: '2025',
		domain: '3D web',
		category: 'product',
		status: 'prototype',
		order: 9,
		outcome:
			'My college portfolio as a 3D solar system: fly between the planets to open my experience, projects and skills.',
		image: 'solar-portfolio-shot.png',
		href: 'https://github.com/hellspit/Dev-Dubey-Portfolio',
		demoUrl: 'https://dev-dubey-portfolio.vercel.app',
	},
	{
		slug: 'advertise3d-website',
		title: 'Advertise3D — Property Showcase Site',
		company: 'Personal',
		year: '2024',
		domain: 'Web',
		category: 'product',
		status: 'prototype',
		order: 10,
		outcome:
			'An animated marketing site for showcasing buildings in 3D — residential, parks and malls — with a customer review form.',
		image: 'advertise3d.png',
		href: 'https://github.com/hellspit/3d-House-exploring',
	},
	{
		slug: 'eeg-anomaly-detection-epilepsy',
		title: 'Anomaly Detection in EEG Signals for Epilepsy Prediction',
		company: 'Personal',
		year: '2024',
		domain: 'Machine learning',
		category: 'product',
		status: 'research',
		order: 1,
		outcome:
			'LSTM, ANN and LRU models that detect anomalies in EEG signals for early epilepsy risk prediction — 97% accuracy, published at AIIoT 2025.',
		image: 'eeg-anomaly.png',
		href: 'https://github.com/hellspit/Anomaly-Detection-in-EEG-Signals-for-Epilepsy-prediction',
	},
	{
		slug: 'parkinsons-disease-prediction',
		title: 'Parkinson’s Disease Prediction',
		company: 'Personal',
		year: '2025',
		domain: 'Machine learning',
		category: 'product',
		status: 'research',
		order: 2,
		outcome:
			'A Streamlit app that predicts the likelihood of Parkinson’s disease from voice measurements, with an ANN and a hybrid CNN + BiLSTM + attention model.',
		image: 'parkinsons.png',
		href: 'https://github.com/hellspit/parkinsons_detection',
		demoUrl: 'https://parkinsondetector.streamlit.app/',
	},
	{
		slug: 'class-engagement-prediction',
		title: 'Student Class-Engagement Prediction',
		company: 'Personal',
		year: '2025',
		domain: 'Machine learning',
		category: 'product',
		status: 'research',
		order: 3,
		outcome:
			'Predicts whether a student is engaged in class from classroom data, with a logistic regression model behind a live Streamlit app.',
		image: 'class-engagement-shot.png',
		href: 'https://github.com/hellspit/Class-engagement',
		demoUrl: 'https://class-engagement.streamlit.app/',
	},
	{
		slug: 'ixana-wiki-knowledge-search',
		title: 'Ixana Wiki — Company Knowledge Search',
		company: 'Ixana',
		year: '2026',
		domain: 'AI · RAG',
		category: 'product',
		status: 'development',
		order: 1,
		outcome:
			'The core of Ixana’s internal wiki: documents from OneDrive, SharePoint and ClickUp, synced, chunked and embedded so anyone can search and ask questions across them.',
		image: 'wiki-search-shot.png',
	},
	{
		slug: 'ixana-wiki-project-radar',
		title: 'Ixana Wiki — Project Radar',
		company: 'Ixana',
		year: '2026',
		domain: 'AI · Meetings',
		category: 'product',
		status: 'development',
		order: 2,
		outcome:
			'Turns a project’s recurring meetings into a running picture of the project: briefs per meeting, a timeline, programme views, an “Ask me” box and a weekly AI write-up.',
		image: 'wiki-radar-shot.png',
	},
	{
		slug: 'ixana-wiki-pmo-task-chat',
		title: 'Ixana Wiki — PMO Task Chat & Reports',
		company: 'Ixana',
		year: '2026',
		domain: 'AI agents · ClickUp',
		category: 'product',
		status: 'development',
		order: 3,
		outcome:
			'Talk or type to manage your ClickUp tasks: an AI chat that turns messages into task updates, with voice input, @mentions, file attachments and AI delayed-task reports.',
		image: 'wiki-pmo-shot.png',
	},
	{
		slug: 'ixana-wiki-patent-management',
		title: 'Ixana Wiki — Patent Management',
		company: 'Ixana',
		year: '2026',
		domain: 'Legal ops · Data',
		category: 'product',
		status: 'development',
		order: 4,
		outcome:
			'A patent workspace inside the wiki: portfolio timeline, spend per patent by fee category, filing-country prioritisation and quoted-vs-invoiced fee comparison, read live from the team’s workbooks.',
		image: 'wiki-patents-shot.png',
	},
	{
		slug: 'patent-invoice-approval',
		title: 'Patent Invoice Approval',
		company: 'Ixana',
		year: '2026',
		domain: 'AI · Finance ops',
		category: 'product',
		status: 'development',
		order: 5,
		outcome:
			'Law-firm invoices read by AI, matched line by line against the agreed rate card, and sent to an admin to approve or reject — started as its own app, then built into the wiki.',
		image: 'patent-invoices-shot.png',
	},
	{
		slug: 'ixana-wiki-meeting-library',
		title: 'Ixana Wiki — Meeting Recordings & Video Library',
		company: 'Ixana',
		year: '2026',
		domain: 'AI · Search',
		category: 'product',
		status: 'development',
		order: 6,
		outcome:
			'Every recorded meeting and training video, transcribed, searchable and playable in the wiki, with a chat that answers from the transcript.',
		image: 'wiki-meetings-shot.png',
	},
	{
		slug: 'ixana-wiki-efficiency-slippage',
		title: 'Ixana Wiki — Team Efficiency & Slippage',
		company: 'Ixana',
		year: '2026',
		domain: 'Analytics',
		category: 'product',
		status: 'development',
		order: 7,
		outcome:
			'Team bandwidth, monthly and quarterly performance, and every delayed ClickUp task with the reason it was late, classified by AI into a fixed set of delay reasons.',
		image: 'wiki-efficiency-shot.png',
	},
	{
		slug: 'clickup-docs-version-control',
		title: 'ClickUp Docs Version Control',
		company: 'Ixana',
		year: '2026',
		domain: 'Integrations',
		category: 'product',
		status: 'development',
		order: 10,
		outcome:
			'Version history for ClickUp Docs, which have none: a nightly sync stores every page, and a line-by-line diff shows what changed between versions.',
		image: 'clickup-docs-vc-shot.png',
	},
	{
		slug: 'shipment-team-view',
		title: 'Shipment Team View',
		company: 'Ixana',
		year: '2026',
		domain: 'Operations',
		category: 'product',
		status: 'development',
		order: 12,
		outcome:
			'The team side of the shipment form: the list of shipment requests from SharePoint, each request’s details, and its attachments, with uploads going straight to SharePoint.',
		image: 'shipment-team-view.png',
		href: 'https://github.com/AnujDubey667/shipment-team-view',
	},
	{
		slug: 'procurement-intake-form',
		title: 'Procurement Intake Form',
		company: 'Ixana',
		year: '2026',
		domain: 'Operations',
		category: 'product',
		status: 'development',
		order: 13,
		outcome:
			'A procurement request form that validates on the server and hands off to n8n, which writes the request to SharePoint and posts a Teams card.',
		image: 'procurement-intake.png',
	},
	{
		slug: 'meeting-transcript-browser',
		title: 'Meeting Transcript Browser',
		company: 'Ixana',
		year: '2026',
		domain: 'AI · Meetings',
		category: 'product',
		status: 'development',
		order: 14,
		outcome:
			'Browse a meeting series’ transcripts, filter them by month and year, and generate an AI summary of any one, behind a shared password.',
		image: 'transcript-browser.png',
	},
];

/**
 * All, then two pills: work done for an employer, and work done on my own.
 * Which one an item falls under is decided by its company — see
 * EMPLOYERS in order.ts.
 */
export const filters = [
	{ key: 'all', label: 'All' },
	{ key: 'professional', label: 'Professional work' },
	{ key: 'personal', label: 'Personal work' },
] as const;

export type FilterKey = (typeof filters)[number]['key'];
