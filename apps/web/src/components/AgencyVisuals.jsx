import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, Code2, FlaskConical, FileText, ShieldCheck, CheckCircle2, PackageCheck } from 'lucide-react';
import { Tilt } from '@/components/Fx';

/*
 * Motion graphics for the AI-Native Agency pillar. Everything loops with CSS
 * (.agent-run, .spin-slow, .flow-line), so <PauseOffscreen />
 * stops it off screen and prefers-reduced-motion turns it off.
 */

const AGENTS = [
	{ icon: Search, name: 'Research agent', task: 'Reads the brief, tickets and docs' },
	{ icon: Code2, name: 'Build agent', task: 'Drafts the workflow and the code' },
	{ icon: FlaskConical, name: 'Eval agent', task: 'Runs the acceptance test suite' },
	{ icon: FileText, name: 'Report agent', task: 'Writes the handover and the docs' },
];

const BADGES = [
	{ label: 'Fixed price', cls: 'left-[2%] top-0' },
	{ label: 'Evals on every run', cls: 'right-[0%] top-0' },
	{ label: 'Named human sign-off', cls: 'bottom-0 left-[-2%]' },
	{ label: 'You own the code', cls: 'bottom-0 right-[2%]' },
];

/** "Live delivery board": a brief going through an agent pod to a shipped outcome. */
export function AgencyBoard({ badges = true, className = '' }) {
	const reduce = useReducedMotion();
	return (
		<div className={`relative mx-auto w-full max-w-[520px] ${badges ? 'py-14' : ''} ${className}`}>
			<div aria-hidden="true" className="spin-slow absolute inset-[-6%] rounded-full border-2 border-dashed border-tone-blue-deep/15" />
			<div aria-hidden="true" className="spin-slower absolute inset-[4%] rounded-full border border-tone-blue-deep/10">
				<span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-tone-blue-deep shadow-[0_0_24px_hsl(221_83%_53%)]" />
				<span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[hsl(199_89%_60%)]" />
			</div>

			<Tilt max={6} className="relative">
				<div className="relative overflow-hidden rounded-[28px] border border-white bg-white/95 p-5 shadow-paper sm:p-6" role="img" aria-label="Example: an AI-native agency project moving from brief, through research, build, eval and report agents, to human review and a shipped outcome">
					<div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 glow [--glow:hsl(199_89%_60%/0.3)]" />
					<div className="relative flex items-center justify-between gap-3">
						<div>
							<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/45">Example project</p>
							<p className="mt-0.5 font-display text-lg font-bold text-ink">Support-inbox autopilot</p>
						</div>
						<span className="inline-flex items-center gap-2 rounded-full bg-tone-blue-deep px-3 py-1 text-xs font-semibold text-white">
							<span className="relative flex h-2 w-2"><span className="ping-soft absolute inset-0 rounded-full bg-white" /><span className="relative h-2 w-2 rounded-full bg-white" /></span>
							Agents running
						</span>
					</div>

					<div className="relative mt-4 rounded-2xl bg-tone-blue/50 px-4 py-3 text-sm text-ink/75">
						<span className="font-semibold text-ink">Brief:</span> triage 2,000 emails a week, draft replies, escalate refunds to a person.
					</div>

					<ul className="relative mt-4 space-y-2.5">
						{AGENTS.map((a, i) => (
							<motion.li
								key={a.name}
								initial={reduce ? false : { opacity: 0, x: 24 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
								className="flex items-center gap-3 rounded-2xl border border-tone-blue-deep/10 bg-white px-3 py-2.5"
							>
								<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-tone-blue-deep to-[hsl(199_89%_60%)] text-white">
									<a.icon className="h-4 w-4" />
								</span>
								<span className="min-w-0 flex-1">
									<span className="flex items-baseline justify-between gap-2">
										<span className="truncate text-sm font-semibold text-ink">{a.name}</span>
										<span className="hidden shrink-0 text-[11px] text-ink/45 sm:inline">{a.task}</span>
									</span>
									<span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-tone-blue">
										<span className="agent-run block h-full rounded-full bg-gradient-to-r from-tone-blue-deep to-[hsl(199_89%_60%)]" style={{ animationDelay: `${i * 0.55}s` }} />
									</span>
								</span>
							</motion.li>
						))}
					</ul>

					<div className="relative mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
						<div className="flex items-center gap-2 rounded-2xl bg-ink px-3 py-2.5 text-white">
							<ShieldCheck className="h-4 w-4 shrink-0 text-[hsl(199_89%_70%)]" />
							<span className="text-xs font-semibold leading-tight">Human review<span className="block font-normal text-white/55">signs off scope & quality</span></span>
						</div>
						<svg aria-hidden="true" viewBox="0 0 40 10" className="h-3 w-10 text-tone-blue-deep">
							<line x1="0" y1="5" x2="40" y2="5" stroke="currentColor" strokeWidth="2" className="flow-line" />
						</svg>
						<div className="flex items-center gap-2 rounded-2xl border border-tone-blue-deep/15 bg-white px-3 py-2.5">
							<PackageCheck className="h-4 w-4 shrink-0 text-tone-blue-deep" />
							<span className="text-xs font-semibold leading-tight text-ink">Outcome shipped<span className="block font-normal text-ink/50">priced per result</span></span>
						</div>
					</div>
				</div>
			</Tilt>

			{badges && BADGES.map((b, i) => (
				<motion.span
					key={b.label}
					initial={reduce ? false : { opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.9 + i * 0.12 }}
					className={`absolute hidden sm:block ${b.cls}`}
				>
					<span className="float-soft inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-paper-sm" style={{ animationDelay: `${i * -1.4}s` }}>
						<CheckCircle2 className="h-4 w-4 text-tone-blue-deep" /> {b.label}
					</span>
				</motion.span>
			))}
		</div>
	);
}
