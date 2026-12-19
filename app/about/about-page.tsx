'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import Contact from '../components/contact';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../lib/social';
import './about.css';
import AboutHeader from './about-header';

gsap.registerPlugin(ScrollTrigger);

// Roles, companies and dates deliberately live on /experience, not here.
export default function AboutPage() {
	const pageRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// No motion means no motion: leave the page as rendered.
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const ctx = gsap.context(() => {
			for (const block of gsap.utils.toArray<HTMLElement>('.about-reveal')) {
				gsap.from(block, {
					y: 24,
					opacity: 0,
					duration: 0.9,
					ease: 'power3.out',
					scrollTrigger: {
						trigger: block,
						start: 'top 88%',
						toggleActions: 'play none none reset',
					},
				});
			}
		}, pageRef);

		return () => ctx.revert();
	}, []);

	return (
		<div ref={pageRef} className='about-page'>
			<AboutHeader />

			<div className='about-content-wrap'>
				<div className='about-container'>
					<section className='about-section about-reveal'>
						<p className='about-section-label'>What I build</p>
						<p>
							At Ixana I build the AI systems the company runs on. Ixana Wiki, the internal RAG knowledge platform I built on Next.js, FastAPI and PostgreSQL/pgvector, is used by 160+ employees every day.
						</p>
						<p>
							I also architected a multi-agent LLM system that drafts PRDs, MVP plans and architecture documents with a human review at each stage, a ClickUp AI agent that turns plain-language requests into confirmed, signed actions, and an AI pipeline that reads legal invoices and tracks spend against the patent portfolio.
						</p>
					</section>

					<figure className='about-figure about-figure-lead about-reveal'>
						{/* biome-ignore lint/performance/noImgElement: static photograph, hand-sized and lazy-loaded */}
						<img
							src='/static/me.jpeg'
							width={899}
							height={1599}
							loading='lazy'
							decoding='async'
							alt='Anuj Dubey walking along a tree-lined path, in a black sweatshirt and a grey scarf.'
						/>
						<figcaption>off the screen, on a winter walk</figcaption>
					</figure>

					<p className='about-pull about-reveal'>
						I like systems that are useful on a Monday morning, not only in a demo.
					</p>

					<section className='about-section about-reveal'>
						<p className='about-section-label'>How I work</p>
						<p>
							I work across the whole stack: Next.js and React on the front, FastAPI and PostgreSQL behind it, deployed on AWS with Docker, with pytest and Vitest suites and CI in GitHub Actions.
						</p>
						<p>
							Where an LLM is involved, I keep a person in the loop and use exact engines for exact answers — a model drafts or plans, and a human or a deterministic report confirms.
						</p>
					</section>

					<section className='about-section about-reveal'>
						<p className='about-section-label'>Research and beyond</p>
						<p>
							I study at IIIT Kalyani. My research on anomaly detection in EEG signals for epilepsy prediction reached 97% accuracy and was presented as a first-author paper at AIIoT 2025 in Kolkata.
						</p>
						<p>
							I was a Grand Finalist at Smart India Hackathon 2025, and served as Placement Coordinator at IIIT Kalyani, working with recruiters to run campus placement drives. In my own time I build things like a quantum circuit simulator with a live 3D Bloch sphere.
						</p>
					</section>

					<section className='about-section about-reveal'>
						<p className='about-section-label'>If any of this resonates</p>
						<p>
							I want to keep building software that solves real problems, with people who care how it&apos;s done.
						</p>
						<p>
							If you&apos;re working on something in that direction, write to me — I&apos;d like to hear about it.
						</p>
						<div className='about-close-links'>
							<a className='about-link' href={`mailto:${EMAIL}`}>
								{EMAIL}
							</a>
							<span className='about-link-sep'>/</span>
							<a
								className='about-link'
								href={LINKEDIN_URL}
								target='_blank'
								rel='noopener noreferrer'
							>
								LinkedIn
							</a>
							<span className='about-link-sep'>/</span>
							<a
								className='about-link'
								href={GITHUB_URL}
								target='_blank'
								rel='noopener noreferrer'
							>
								GitHub
							</a>
							<span className='about-link-sep'>/</span>
							<a
								className='about-link'
								href={RESUME_URL}
								target='_blank'
								rel='noopener noreferrer'
							>
								Resume
							</a>
						</div>
					</section>
				</div>
			</div>

			<Contact />
		</div>
	);
}
