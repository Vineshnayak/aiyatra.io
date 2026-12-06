import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock, Plus, Minus, Hammer, Phone, Check } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { Header, Footer } from '@/components/SiteChrome';
import { NeuralField, Aurora, SplitWords, useSpotlight } from '@/components/Fx';
import { SectionLabel, PrimaryButton, GhostButton } from '@/components/Kit';
import { AgencyBoard } from '@/components/AgencyVisuals';
import { CONTACT_EMAIL } from '@/data/site';
import { AGENCY_MAIL, SOLUTIONS, WORKSHOP, FLOW, POD, SIGNALS, RESOURCES, AGENCY_FAQ } from '@/data/agency';

function Heading({ n, label, title, accent, body, light = false, center = false }) {
	return (
		<Reveal from="up" className={center ? 'mx-auto text-center' : ''}>
			<SectionLabel n={n} light={light}>{label}</SectionLabel>
			<h2 className={`mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.04] sm:text-5xl ${center ? 'mx-auto' : ''} ${light ? 'text-white' : 'text-ink'}`}>
				{title}{' '}
				{accent && <span className={light ? 'bg-gradient-to-r from-white via-[hsl(199_89%_70%)] to-white bg-clip-text text-transparent' : 'text-gradient'}>{accent}</span>}
			</h2>
			{body && <p className={`mt-4 max-w-2xl text-lg leading-relaxed ${center ? 'mx-auto' : ''} ${light ? 'text-white/60' : 'text-ink/60'}`}>{body}</p>}
		</Reveal>
	);
}

/* ——— Hero: what AIYatra does, in one screen ——— */

function Hero() {
	const facts = [
		['2–8 weeks', 'typical first launch'],
		['1 fixed quote', 'no hourly billing'],
		['6', 'solutions to choose from'],
	];
	return (
		<section id="top" className="relative overflow-hidden">
			<Aurora />
			<div aria-hidden="true" className="bg-grid mask-fade-y absolute inset-0" />
			<div aria-hidden="true" className="absolute inset-0"><NeuralField /></div>
			<div className="wrap relative grid items-center gap-14 pb-20 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16">
				<div>
					<Reveal from="down">
						<span className="inline-flex items-center gap-2 rounded-full border border-tone-blue-deep/15 bg-white/80 py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink/75">
							<span className="rounded-full bg-tone-blue-deep px-2.5 py-0.5 text-xs font-semibold text-white">AIYatra</span>
							AI-Native Agency
						</span>
					</Reveal>
					<h1 className="mt-7 font-display text-[2.7rem] font-bold leading-[1.02] text-ink sm:text-6xl xl:text-[4.2rem]">
						<SplitWords text="We build AI that does" />{' '}
						<SplitWords text="the work for your business." wordClassName="text-gradient" delay={0.25} />
					</h1>
					<Reveal from="left" delay={0.45}>
						<p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65 sm:text-xl">
							AIYatra designs, builds and launches <strong className="font-semibold text-ink">AI agents, automations and AI-powered apps</strong> for
							startups and businesses. One fixed price, a working demo every week, and code you own.
						</p>
					</Reveal>
					<Reveal from="up" delay={0.6}>
						<dl className="mt-8 grid max-w-xl grid-cols-3 gap-4">
							{facts.map(([v, l]) => (
								<div key={l} className="border-l-2 border-tone-blue-deep/20 pl-4">
									<dd className="font-display text-2xl font-bold text-ink sm:text-3xl">{v}</dd>
									<dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/50">{l}</dt>
								</div>
							))}
						</dl>
					</Reveal>
					<Reveal from="up" delay={0.7}>
						<div className="mt-9 flex flex-wrap gap-3">
							<PrimaryButton href={AGENCY_MAIL.hire}><Phone className="h-4 w-4" /> Book a free discovery call</PrimaryButton>
							<GhostButton href="#solutions">See what we build <ArrowRight className="h-4 w-4" /></GhostButton>
						</div>
					</Reveal>
				</div>
				<Reveal from="right" delay={0.2}>
					<AgencyBoard />
				</Reveal>
			</div>
		</section>
	);
}

/* ——— 01 · What we build ——— */

function SolutionCard({ s, i }) {
	const spot = useSpotlight();
	return (
		<Reveal from={['left', 'up', 'right'][i % 3]} delay={(i % 3) * 0.08} className="flex">
			<div onMouseMove={spot} className="spotlight group flex flex-1 flex-col rounded-[24px] border border-tone-blue-deep/10 bg-white p-6 shadow-paper-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-paper">
				<div className="flex items-start justify-between gap-3">
					<span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-tone-blue-deep to-[hsl(199_89%_60%)] text-white shadow-[0_10px_24px_-10px_hsl(221_83%_53%/0.8)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
						<s.icon className="h-6 w-6" />
					</span>
					<span className="inline-flex items-center gap-1.5 rounded-full bg-tone-blue px-3 py-1 text-xs font-semibold text-tone-blue-deep">
						<Clock className="h-3.5 w-3.5" /> {s.weeks}
					</span>
				</div>
				<h3 className="mt-5 font-display text-xl font-bold leading-snug text-ink">{s.title}</h3>
				<p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{s.body}</p>
				<p className="mt-4 border-t border-tone-blue-deep/10 pt-4 text-[13px] leading-relaxed text-ink/55">
					<span className="font-semibold text-tone-blue-deep">For example: </span>{s.example}
				</p>
			</div>
		</Reveal>
	);
}

function Solutions() {
	return (
		<section id="solutions" className="relative scroll-mt-24 py-24 sm:py-28">
			<div className="wrap">
				<Heading n="01" label="What we build" title="Six solutions," accent="one way of working." body="Each one is a finished, working system in your tools, not a report or a prototype that stays in a demo. Timelines are typical for a first version." />
				<div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{SOLUTIONS.map((s, i) => <SolutionCard key={s.title} s={s} i={i} />)}
				</div>
				<Reveal from="up" delay={0.1}>
					<div className="mt-5 flex flex-col gap-4 rounded-[24px] bg-tone-blue/50 p-6 ring-1 ring-tone-blue-deep/10 sm:flex-row sm:items-center">
						<span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-tone-blue-deep shadow-paper-sm"><WORKSHOP.icon className="h-6 w-6" /></span>
						<div className="flex-1">
							<p className="font-display text-lg font-bold text-ink">{WORKSHOP.title} <span className="ml-2 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-tone-blue-deep">{WORKSHOP.weeks}</span></p>
							<p className="mt-1 text-sm text-ink/60">{WORKSHOP.body}</p>
						</div>
						<GhostButton href={AGENCY_MAIL.hire} className="shrink-0">Ask about a workshop</GhostButton>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* ——— 02 · How it works: the delivery flow ——— */

function Flow() {
	const ref = useRef(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
	const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
	const scaleX = useTransform(progress, [0, 1], [0, 1]);
	const height = useTransform(progress, [0, 1], ['0%', '100%']);
	return (
		<section id="flow" className="relative scroll-mt-24 overflow-hidden bg-ink py-24 text-white sm:py-28">
			<div aria-hidden="true" className="absolute inset-0 opacity-40"><NeuralField density={0.00006} /></div>
			<div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/4 h-[500px] w-[500px] glow [--glow:hsl(221_83%_53%/0.45)]" />
			<div className="wrap relative">
				<Heading light n="02" label="How it works" title="From first call to launch," accent="in five steps." body="You always know what is being built, what it costs, and when you will see it." />

				<ol ref={ref} className="relative mt-16 grid gap-8 lg:grid-cols-5 lg:gap-5">
					{/* Connector: down on mobile, across on desktop. Fills as you scroll. */}
					<span aria-hidden="true" className="absolute left-[27px] top-0 h-full w-[3px] rounded-full bg-white/10 lg:left-0 lg:right-0 lg:top-[27px] lg:h-[3px] lg:w-auto" />
					<motion.span aria-hidden="true" style={{ height }} className="absolute left-[27px] top-0 w-[3px] rounded-full bg-gradient-to-b from-tone-blue-deep to-[hsl(199_89%_60%)] lg:hidden" />
					<motion.span aria-hidden="true" style={{ scaleX }} className="absolute left-0 right-0 top-[27px] hidden h-[3px] origin-left rounded-full bg-gradient-to-r from-tone-blue-deep to-[hsl(199_89%_60%)] lg:block" />
					{FLOW.map((f, i) => (
						<motion.li
							key={f.title}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: '0px 0px -80px 0px' }}
							transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
							className="relative flex gap-5 lg:flex-col lg:gap-0"
						>
							<span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-tone-blue-deep shadow-[0_0_0_8px_hsl(224_64%_14%)]">
								<f.icon className="h-6 w-6" />
							</span>
							<div className="lg:mt-6">
								<p className="font-display text-sm font-bold text-[hsl(199_89%_70%)]">Step {i + 1} · {f.time}</p>
								<p className="mt-1.5 font-display text-xl font-bold leading-snug">{f.title}</p>
								<p className="mt-2 text-sm leading-relaxed text-white/60">{f.body}</p>
							</div>
						</motion.li>
					))}
				</ol>

				<Reveal from="up" delay={0.2}>
					<div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10 sm:flex-row sm:items-center sm:p-7">
						<p className="max-w-2xl text-white/75"><strong className="text-white">After launch:</strong> pick a monthly support plan for monitoring, fixes and upgrades as AI models improve, or run it yourself with the docs and training we hand over.</p>
						<a href={AGENCY_MAIL.hire} className="active-press inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-tone-blue-deep transition-transform hover:-translate-y-0.5">
							Start with step 1 <ArrowRight className="h-4 w-4" />
						</a>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* ——— 03 · Who builds it ——— */

const INCLUDED = [
	'One lead engineer as your single point of contact',
	'A working demo every week',
	'A written acceptance test, agreed before the build',
	'Full source code and documentation at launch',
	'A training session for your team',
];

function Team() {
	return (
		<section id="team" className="relative scroll-mt-24 overflow-hidden bg-paper-soft py-24 sm:py-28">
			<div aria-hidden="true" className="bg-grid mask-fade-y absolute inset-0 opacity-60" />
			<div className="wrap relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
				<div>
					<Heading n="03" label="Who builds it" title="A small pod" accent="for every project." body="A lead engineer, a few specialist builders and a set of AI agents. Small enough to move fast, with one person accountable for your result." />
					<ul className="mt-8 space-y-3">
						{POD.map((p, i) => (
							<Reveal as="li" key={p.title} from="left" delay={0.1 + i * 0.08}>
								<div className="flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-tone-blue-deep/10">
									<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tone-blue-deep font-display text-sm font-bold text-white">{i + 1}</span>
									<span>
										<span className="block font-display text-lg font-bold text-ink">{p.title}</span>
										<span className="block text-sm text-ink/60">{p.body}</span>
									</span>
								</div>
							</Reveal>
						))}
					</ul>
				</div>
				<Reveal from="right" delay={0.1}>
					<div className="rounded-[28px] border border-tone-blue-deep/10 bg-white p-7 shadow-paper sm:p-8">
						<p className="text-xs font-semibold uppercase tracking-[0.22em] text-tone-blue-deep">Every project includes</p>
						<ul className="mt-6 space-y-4">
							{INCLUDED.map((item, i) => (
								<motion.li
									key={item}
									initial={{ opacity: 0, x: 30 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true }}
									transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
									className="flex items-center gap-4"
								>
									<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-tone-blue-deep to-[hsl(199_89%_60%)] text-white"><Check className="h-4 w-4" /></span>
									<span className="font-semibold text-ink">{item}</span>
								</motion.li>
							))}
						</ul>
						<div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-tone-blue-deep p-5 text-white sm:flex-row sm:items-center">
							<p className="text-sm text-white/80"><strong className="text-white">Are you a builder?</strong> Join a pod and work on real client projects.</p>
							<a href={AGENCY_MAIL.join} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-tone-blue-deep transition-transform hover:-translate-y-0.5">
								<Hammer className="h-4 w-4" /> Join a pod
							</a>
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

/* ——— 04 · Why now ——— */

function WhyNow() {
	return (
		<section id="why" className="relative scroll-mt-24 py-24 sm:py-28">
			<div className="wrap">
				<Heading n="04" label="Why now" title="Investors are betting on" accent="AI that delivers the work." />
				<div className="mt-12 grid gap-5 md:grid-cols-2">
					{SIGNALS.map((s, i) => (
						<Reveal key={s.who} from={i ? 'right' : 'left'} delay={i * 0.1} className="flex">
							<a href={s.href} target="_blank" rel="noreferrer" className={`hover-lift group flex flex-1 flex-col rounded-[28px] p-7 sm:p-8 ${i ? 'border border-tone-blue-deep/10 bg-gradient-to-br from-white to-paper-soft shadow-paper-sm' : 'bg-gradient-to-br from-tone-blue-deep via-[hsl(224_76%_40%)] to-ink text-white shadow-paper'}`}>
								<p className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${i ? 'text-tone-blue-deep' : 'text-white/60'}`}>{s.who} · {s.when}</p>
								<p className="mt-4 font-display text-2xl font-bold leading-tight sm:text-3xl">{s.title}</p>
								<p className={`mt-3 flex-1 ${i ? 'text-ink/60' : 'text-white/75'}`}>{s.body}</p>
								<span className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${i ? 'text-tone-blue-deep' : ''}`}>Read the source <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
							</a>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

/* ——— 05 · Resources + FAQ ——— */

function ResourcesAndFaq() {
	const reduce = useReducedMotion();
	const [open, setOpen] = useState(0);
	return (
		<section id="resources" className="relative scroll-mt-24 overflow-hidden bg-paper-soft py-24 sm:py-28">
			<div aria-hidden="true" className="bg-grid mask-fade-y absolute inset-0 opacity-60" />
			<div className="wrap relative grid gap-14 lg:grid-cols-2 lg:gap-20">
				<div>
					<Heading n="05" label="Resources" title="Learn the" accent="thinking behind it." />
					<ul className="mt-8 divide-y divide-tone-blue-deep/10 overflow-hidden rounded-[24px] border border-tone-blue-deep/10 bg-white">
						{RESOURCES.map((r, i) => {
							const external = /^https?:/.test(r.href);
							return (
								<Reveal as="li" key={r.title} from="left" delay={i * 0.05}>
									<a href={r.href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-tone-blue/40">
										<r.icon className="h-5 w-5 shrink-0 text-tone-blue-deep" />
										<span className="min-w-0 flex-1">
											<span className="block font-semibold text-ink group-hover:text-tone-blue-deep">{r.title}</span>
											<span className="block text-sm text-ink/50">{r.by}</span>
										</span>
										<ArrowUpRight className="h-4 w-4 shrink-0 text-tone-blue-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
									</a>
								</Reveal>
							);
						})}
					</ul>
				</div>
				<div id="faq" className="scroll-mt-24">
					<Heading label="Questions" title="Straight" accent="answers." />
					<div className="mt-8 space-y-3">
						{AGENCY_FAQ.map((f, i) => {
							const isOpen = open === i;
							return (
								<Reveal key={f.q} from="right" delay={i * 0.05}>
									<div className={`overflow-hidden rounded-[22px] border bg-white transition-shadow ${isOpen ? 'border-tone-blue-deep/25 shadow-paper' : 'border-tone-blue-deep/10'}`}>
										<button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
											<span className="font-display text-lg font-bold text-ink">{f.q}</span>
											<span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? 'bg-tone-blue-deep text-white' : 'bg-tone-blue text-tone-blue-deep'}`}>
												{isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
											</span>
										</button>
										<AnimatePresence initial={false}>
											{isOpen && (
												<motion.div
													id={`faq-${i}`}
													initial={reduce ? false : { height: 0, opacity: 0 }}
													animate={{ height: 'auto', opacity: 1 }}
													exit={reduce ? undefined : { height: 0, opacity: 0 }}
													transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
												>
													<p className="px-6 pb-6 leading-relaxed text-ink/65">{f.a}</p>
												</motion.div>
											)}
										</AnimatePresence>
									</div>
								</Reveal>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}

/* ——— Closing CTA ——— */

function Cta() {
	return (
		<section className="relative overflow-hidden py-24 sm:py-28">
			<Aurora />
			<div className="wrap-narrow relative">
				<Reveal from="zoom">
					<div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-tone-blue-deep via-[hsl(224_76%_40%)] to-ink px-6 py-16 text-center text-white shadow-paper sm:px-12 sm:py-20">
						<div aria-hidden="true" className="absolute inset-0 opacity-50"><NeuralField density={0.00012} /></div>
						<h2 className="relative mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.05] sm:text-5xl">Show us the work. We’ll tell you if AI can do it.</h2>
						<p className="relative mx-auto mt-5 max-w-xl text-lg text-white/70">A free 30-minute call, an honest answer, and a fixed quote if it makes sense.</p>
						<div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
							<a href={AGENCY_MAIL.hire} className="active-press inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-tone-blue-deep transition-transform hover:-translate-y-0.5">
								<Phone className="h-4 w-4" /> Book a discovery call
							</a>
							<GhostButton light href={AGENCY_MAIL.join}><Hammer className="h-4 w-4" /> Join a build pod</GhostButton>
						</div>
						<p className="relative mt-6 text-sm text-white/55">
							Or write to <a href={AGENCY_MAIL.question} className="font-semibold text-white underline underline-offset-4">{CONTACT_EMAIL}</a>
						</p>
					</div>
				</Reveal>
			</div>
		</section>
	);
}

export default function AgencyPage() {
	return (
		<div className="min-h-screen bg-white text-ink antialiased">
			<Helmet>
				<title>AI-Native Agency — AIYatra</title>
				<meta
					name="description"
					content="AIYatra AI-Native Agency builds AI support agents, document automation, knowledge assistants, sales automation, AI-powered apps and private AI for businesses. Fixed quotes, weekly demos, launch in 2–8 weeks, and code you own."
				/>
			</Helmet>
			<Header />
			<main id="main">
				<Hero />
				<Solutions />
				<Flow />
				<Team />
				<WhyNow />
				<ResourcesAndFaq />
				<Cta />
			</main>
			<Footer />
		</div>
	);
}
