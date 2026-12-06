import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Plus, Minus, Check, Copy, MousePointerClick, Paperclip, Send, Briefcase, GraduationCap, Building2 } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { Header, Footer } from '@/components/SiteChrome';
import { NeuralField, Aurora, SplitWords, useSpotlight } from '@/components/Fx';
import { SectionLabel, PrimaryButton, GhostButton } from '@/components/Kit';
import { CONTACT_EMAIL } from '@/data/site';
import { ROLES, TEAMS, ROLE_TYPE, ELIGIBILITY, applyMail, applySubject } from '@/data/careers';

const STEPS = [
	{ icon: MousePointerClick, title: 'Click “Apply”', body: 'Your email app opens with the role already in the subject line.' },
	{ icon: Paperclip, title: 'Fill in & attach', body: 'Complete the short template, add anything else below it, and attach your resume / CV.' },
	{ icon: Send, title: 'Send', body: `It goes to ${CONTACT_EMAIL}. We read every application.` },
];

function CopySubject({ role }) {
	const [done, setDone] = useState(false);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(applySubject(role));
			setDone(true);
			setTimeout(() => setDone(false), 1800);
		} catch { /* clipboard blocked: the subject is shown in the tooltip */ }
	};
	return (
		<button type="button" onClick={copy} title={applySubject(role)} className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink/55 transition-colors hover:text-tone-blue-deep">
			{done ? <Check className="h-4 w-4 text-tone-blue-deep" /> : <Copy className="h-4 w-4" />}
			{done ? 'Subject copied' : 'Copy subject'}
		</button>
	);
}

function RoleCard({ role, open, onToggle, i }) {
	const reduce = useReducedMotion();
	const spot = useSpotlight();
	const team = TEAMS.find((t) => t.id === role.team);
	return (
		<motion.article
			layout={!reduce}
			initial={reduce ? false : { opacity: 0, y: 24 }}
			animate={{ opacity: 1, y: 0 }}
			exit={reduce ? undefined : { opacity: 0, y: -12 }}
			transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
			onMouseMove={spot}
			className={`spotlight overflow-hidden rounded-[24px] border bg-white transition-shadow ${open ? 'border-tone-blue-deep/25 shadow-paper' : 'border-tone-blue-deep/10 shadow-paper-sm hover:shadow-paper'}`}
		>
			<button type="button" onClick={onToggle} aria-expanded={open} aria-controls={`role-${role.id}`} className="flex w-full items-start gap-5 p-6 text-left sm:p-7">
				<span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-tone-blue-deep to-[hsl(199_89%_60%)] text-white shadow-[0_10px_24px_-10px_hsl(221_83%_53%/0.8)] sm:flex">
					<team.icon className="h-6 w-6" />
				</span>
				<span className="min-w-0 flex-1">
					<span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-tone-blue-deep">{team.label}</span>
					<span className="mt-1.5 block font-display text-xl font-bold leading-snug text-ink sm:text-2xl">{role.title}</span>
					<span className="mt-2 block text-sm leading-relaxed text-ink/60">{role.summary}</span>
					<span className="mt-3 flex flex-wrap gap-2">
						<span className="inline-flex items-center gap-1.5 rounded-full bg-tone-blue/70 px-3 py-1 text-xs font-semibold text-tone-blue-deep"><MapPin className="h-3.5 w-3.5" /> {ROLE_TYPE}</span>
						<span className="inline-flex items-center gap-1.5 rounded-full bg-tone-blue/70 px-3 py-1 text-xs font-semibold text-tone-blue-deep"><GraduationCap className="h-3.5 w-3.5" /> {ELIGIBILITY}</span>
					</span>
				</span>
				<span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${open ? 'bg-tone-blue-deep text-white' : 'bg-tone-blue text-tone-blue-deep'}`}>
					{open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
				</span>
			</button>

			<AnimatePresence initial={false}>
				{open && (
					<motion.div
						id={`role-${role.id}`}
						initial={reduce ? false : { height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={reduce ? undefined : { height: 0, opacity: 0 }}
						transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
					>
						<div className="border-t border-tone-blue-deep/10 px-6 pb-7 pt-6 sm:px-7 sm:pl-[92px]">
							{role.channels && (
								<div className="mb-6">
									<p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/45">Channels you will run</p>
									<div className="mt-3 flex flex-wrap gap-2">
										{role.channels.map((c, k) => (
											<motion.span key={c} initial={reduce ? false : { opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + k * 0.04, type: 'spring', stiffness: 300, damping: 20 }} className="rounded-full border border-tone-blue-deep/15 bg-white px-3 py-1 text-sm font-semibold text-ink">
												{c}
											</motion.span>
										))}
									</div>
								</div>
							)}
							<div className="grid gap-6 md:grid-cols-2">
								{[['What you will do', role.do], ['What we look for', role.look]].map(([h, items]) => (
									<div key={h}>
										<p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/45">{h}</p>
										<ul className="mt-3 space-y-2.5">
											{items.map((it) => (
												<li key={it} className="flex gap-2.5 text-sm leading-relaxed text-ink/75">
													<Check className="mt-0.5 h-4 w-4 shrink-0 text-tone-blue-deep" /> {it}
												</li>
											))}
										</ul>
									</div>
								))}
							</div>
							<div className="mt-7 flex flex-wrap items-center gap-2">
								<PrimaryButton href={applyMail(role)}><Mail className="h-4 w-4" /> Apply for this role</PrimaryButton>
								<CopySubject role={role} />
							</div>
							<p className="mt-3 text-xs text-ink/45">Opens your email app with the subject and a short template filled in. Attach your resume / CV before sending.</p>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.article>
	);
}

function Roles() {
	const [team, setTeam] = useState('all');
	const [open, setOpen] = useState(ROLES[0].id);
	const tabs = [{ id: 'all', label: 'All roles', icon: Briefcase }, ...TEAMS];
	const list = ROLES.filter((r) => team === 'all' || r.team === team);
	const count = (id) => (id === 'all' ? ROLES.length : ROLES.filter((r) => r.team === id).length);
	return (
		<section id="roles" className="relative scroll-mt-24 py-24 sm:py-28">
			<div className="wrap-narrow">
				<Reveal from="up">
					<SectionLabel n="02">Open roles</SectionLabel>
					<h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] text-ink sm:text-5xl">
						{ROLES.length} open roles, <span className="text-gradient">two teams.</span>
					</h2>
				</Reveal>
				<Reveal from="up" delay={0.1}>
					<div role="tablist" aria-label="Filter roles by team" className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
						{tabs.map((t) => (
							<button
								key={t.id}
								type="button"
								role="tab"
								aria-selected={team === t.id}
								onClick={() => setTeam(t.id)}
								className={`relative inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${team === t.id ? 'border-transparent text-white' : 'border-tone-blue-deep/15 bg-white text-ink/70 hover:text-tone-blue-deep'}`}
							>
								{team === t.id && <motion.span layoutId="careers-tab" className="absolute inset-0 rounded-full bg-tone-blue-deep shadow-[0_14px_34px_-12px_hsl(221_83%_53%/0.8)]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
								<t.icon className="relative h-4 w-4" />
								<span className="relative">{t.label}</span>
								<span className={`relative rounded-full px-2 py-0.5 text-xs ${team === t.id ? 'bg-white/20' : 'bg-tone-blue text-tone-blue-deep'}`}>{count(t.id)}</span>
							</button>
						))}
					</div>
				</Reveal>
				<div className="mt-6 space-y-4">
					<AnimatePresence mode="popLayout" initial={false}>
						{list.map((r, i) => (
							<RoleCard key={r.id} role={r} i={i} open={open === r.id} onToggle={() => setOpen(open === r.id ? null : r.id)} />
						))}
					</AnimatePresence>
				</div>
			</div>
		</section>
	);
}

function HowToApply() {
	return (
		<section id="apply" className="relative scroll-mt-24 overflow-hidden bg-ink py-24 text-white sm:py-28">
			<div aria-hidden="true" className="absolute inset-0 opacity-40"><NeuralField density={0.00006} /></div>
			<div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/4 h-[500px] w-[500px] glow [--glow:hsl(221_83%_53%/0.45)]" />
			<div className="wrap relative">
				<Reveal from="up">
					<SectionLabel n="01" light>How to apply</SectionLabel>
					<h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.04] sm:text-5xl">Three steps. <span className="bg-gradient-to-r from-white via-[hsl(199_89%_70%)] to-white bg-clip-text text-transparent">No forms, no portals.</span></h2>
				</Reveal>
				<ol className="relative mt-14 grid gap-5 md:grid-cols-3">
					<span aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-transparent via-[hsl(199_89%_60%/0.6)] to-transparent md:block" />
					{STEPS.map((s, i) => (
						<motion.li
							key={s.title}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
						>
							<span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white text-tone-blue-deep shadow-[0_0_0_8px_hsl(224_64%_14%)]"><s.icon className="h-6 w-6" /></span>
							<p className="mt-5 font-display text-sm font-bold text-[hsl(199_89%_70%)]">Step {i + 1}</p>
							<p className="mt-1 font-display text-2xl font-bold">{s.title}</p>
							<p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
						</motion.li>
					))}
				</ol>
				<Reveal from="up" delay={0.2}>
					<p className="mt-12 rounded-2xl bg-white/[0.06] p-5 text-sm leading-relaxed text-white/70 ring-1 ring-white/10">
						<strong className="text-white">Button not opening your email?</strong> Write to <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-white underline underline-offset-4">{CONTACT_EMAIL}</a> with
						the subject <span className="font-semibold text-white">“Application: &lt;role name&gt; — AIYatra Careers”</span> and attach your resume / CV.
					</p>
				</Reveal>
			</div>
		</section>
	);
}

export default function CareersPage() {
	return (
		<div className="min-h-screen bg-white text-ink antialiased">
			<Helmet>
				<title>Careers — AIYatra</title>
				<meta
					name="description"
					content="Careers at AIYatra: full-time, work-from-office roles in Hyderabad for fresh graduates. AI research (language models and agents, model architectures, evaluation, research internship) and a social media and community manager for WhatsApp, Discord, X, Instagram, Facebook and more. Apply by email."
				/>
			</Helmet>
			<Header />
			<main id="main">
				<section id="top" className="relative overflow-hidden">
					<Aurora />
					<div aria-hidden="true" className="bg-grid mask-fade-y absolute inset-0" />
					<div aria-hidden="true" className="absolute inset-0"><NeuralField /></div>
					<div className="wrap relative pb-20 pt-14 text-center lg:pt-20">
						<Reveal from="down">
							<span className="inline-flex items-center gap-2 rounded-full border border-tone-blue-deep/15 bg-white/80 py-1.5 pl-1.5 pr-4 text-sm font-medium text-ink/75">
								<span className="rounded-full bg-tone-blue-deep px-2.5 py-0.5 text-xs font-semibold text-white">Hiring</span>
								Careers at AIYatra
							</span>
						</Reveal>
						<h1 className="mx-auto mt-7 max-w-4xl font-display text-[2.7rem] font-bold leading-[1.02] text-ink sm:text-6xl xl:text-[4.4rem]">
							<SplitWords text="Do research that matters." />{' '}
							<SplitWords text="Tell the world about it." wordClassName="text-gradient" delay={0.25} />
						</h1>
						<Reveal from="up" delay={0.45}>
							<p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/65 sm:text-xl">
								Full-time, in-person roles at our Hyderabad office, open only to fresh graduates. Join as an AI
								researcher who reproduces and extends real papers, or as the person who runs AIYatra’s channels
								from WhatsApp to X.com.
							</p>
						</Reveal>
						<Reveal from="up" delay={0.52}>
							<div className="mt-6 flex flex-wrap justify-center gap-2">
								{[[Briefcase, 'Full-time'], [Building2, 'Work from office · Hyderabad'], [GraduationCap, 'Fresh graduates only']].map(([Icon, label]) => (
									<span key={label} className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-tone-blue-deep ring-1 ring-tone-blue-deep/15"><Icon className="h-4 w-4" /> {label}</span>
								))}
							</div>
						</Reveal>
						<Reveal from="up" delay={0.6}>
							<div className="mt-9 flex flex-wrap justify-center gap-3">
								<PrimaryButton href="#roles">See open roles <ArrowRight className="h-4 w-4" /></PrimaryButton>
								<GhostButton href="#apply">How to apply</GhostButton>
							</div>
						</Reveal>
						<Reveal from="up" delay={0.7}>
							<div className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-4">
								{[
									[String(ROLES.filter((r) => r.team === 'research').length), 'AI research roles'],
									[String(ROLES.filter((r) => r.team === 'social').length), 'Social media role'],
									['Freshers', 'only · in-office'],
								].map(([v, l]) => (
									<div key={l} className="rounded-2xl bg-white/80 p-4 shadow-paper-sm ring-1 ring-tone-blue-deep/10">
										<p className="font-display text-3xl font-bold text-ink">{v}</p>
										<p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/50">{l}</p>
									</div>
								))}
							</div>
						</Reveal>
					</div>
				</section>
				<HowToApply />
				<Roles />
			</main>
			<Footer />
		</div>
	);
}
