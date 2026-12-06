// AIYatra AI-Native Agency — copy and data for /agency and the home page's
// agency section. /agency talks only about the agency: keep other AIYatra
// programs off it. Timelines are typical ranges for a first version, not
// guarantees; every project gets its own written quote. External claims link
// to their primary sources — re-check them when editing.

import {
	Bot, FileSearch, FileSpreadsheet, Megaphone, Code2, Cpu, GraduationCap,
	Phone, ClipboardList, Hammer, ShieldCheck, Rocket, LineChart, Wrench,
} from 'lucide-react';
import { CONTACT_EMAIL } from './site';

const mail = (subject, body = '') =>
	`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export const AGENCY_MAIL = {
	hire: mail('AIYatra AI-Native Agency — Project enquiry', 'Company:\nWhat should the AI do for you?\nWho does this work today, and how much time does it take?\nTools you use (WhatsApp, Gmail, Tally, Zoho, Excel…):\nWhen do you need it?\n'),
	join: mail('AIYatra AI-Native Agency — Join a build pod', 'Name:\nWhat you build (agents, web, data, evals, design…):\nGitHub / portfolio:\nHours per week you can give:\n'),
	question: mail('AIYatra AI-Native Agency — Question'),
};

/* ——— what AIYatra builds ——— */

export const SOLUTIONS = [
	{
		icon: Bot,
		title: 'AI support agent',
		body: 'Answers customer questions on WhatsApp, your website or email from your own FAQs and policies, and hands hard cases to a person.',
		example: 'A clinic answering appointment and pricing questions at 11 pm.',
		weeks: '3–4 weeks',
	},
	{
		icon: FileSpreadsheet,
		title: 'Document & invoice processing',
		body: 'Reads invoices, forms, bank statements and PDFs, pulls out the fields you need and puts them into Excel, Tally, Zoho or your ERP.',
		example: 'An accounts team that stops re-typing 500 invoices a month.',
		weeks: '2–4 weeks',
	},
	{
		icon: FileSearch,
		title: 'Company knowledge assistant',
		body: 'A private chat over your documents, SOPs and tickets that answers with sources, so new staff stop asking the same questions.',
		example: 'An IT services firm searching 10 years of project docs.',
		weeks: '3–5 weeks',
	},
	{
		icon: Megaphone,
		title: 'Sales & marketing automation',
		body: 'Researches leads, drafts personalised outreach and social posts, and keeps your CRM updated. A person approves before anything is sent.',
		example: 'A B2B startup sending 40 researched emails a day instead of 5.',
		weeks: '2–3 weeks',
	},
	{
		icon: Code2,
		title: 'AI-powered web apps & MVPs',
		body: 'Internal tools, dashboards and product MVPs with AI features built in, made with coding agents and reviewed by engineers.',
		example: 'A founder with a clickable, deployed MVP to show investors.',
		weeks: '4–8 weeks',
	},
	{
		icon: Cpu,
		title: 'Private AI on your own servers',
		body: 'Small open models, fine-tuned and run on your hardware or cloud, for data that cannot leave your company.',
		example: 'A hospital summarising notes without sending data outside.',
		weeks: '6–10 weeks',
	},
];

export const WORKSHOP = {
	icon: GraduationCap,
	title: 'AI workshops for your team',
	body: 'Hands-on sessions where your team builds alongside our engineers, so your own people can use and maintain what we build.',
	weeks: '1–2 days',
};

/* ——— how a project runs ——— */

export const FLOW = [
	{ icon: Phone, title: 'Free discovery call', time: '30 minutes', body: 'You show us the work. We tell you honestly whether AI can do it, and roughly how.' },
	{ icon: ClipboardList, title: 'Written scope & quote', time: 'Within 3 working days', body: 'What we build, what “done” means, the timeline and one fixed price. No hourly billing.' },
	{ icon: Hammer, title: 'Build with weekly demos', time: '2–8 weeks', body: 'A small pod builds with AI agents. You see a working demo every week, not a slide deck.' },
	{ icon: ShieldCheck, title: 'Test & sign-off', time: '1 week', body: 'We test on your real examples. You sign off only when it meets the agreed bar.' },
	{ icon: Rocket, title: 'Launch & hand over', time: 'Day of launch', body: 'Deployed in your tools, with source code, documentation and a training session for your team.' },
];

/* ——— who builds it ——— */

export const POD = [
	{ title: 'A lead engineer', body: 'Owns your project end to end and is your single point of contact.' },
	{ title: '2–3 specialist builders', body: 'Picked for the skills your project needs: agents, data, web or ML.' },
	{ title: 'AI agents', body: 'Do the repeatable work: research, drafting, coding and testing.' },
];

/* ——— why now (short) ——— */

export const SIGNALS = [
	{
		who: 'Y Combinator',
		when: 'Requests for Startups, 2026',
		title: 'AI-Native Agencies',
		body: 'YC asked for agencies that use AI to do the work themselves and sell the finished result, with software-like margins.',
		href: 'https://www.ycombinator.com/rfs',
	},
	{
		who: 'Sequoia Capital',
		when: 'Services: The New Software',
		title: '“A copilot sells the tool. An autopilot sells the work.”',
		body: 'For every dollar businesses spend on software, they spend six on services. That is the work AI can now do.',
		href: 'https://sequoiacap.com/article/services-the-new-software',
	},
];

/* ——— resources ——— */

export const RESOURCES = [
	{ icon: LineChart, title: 'YC Requests for Startups', by: 'Y Combinator', href: 'https://www.ycombinator.com/rfs' },
	{ icon: LineChart, title: 'Services: The New Software', by: 'Sequoia Capital', href: 'https://sequoiacap.com/article/services-the-new-software' },
	{ icon: LineChart, title: 'Service-as-Software', by: 'Foundation Capital', href: 'https://foundationcapital.com/ai-service-as-software/' },
	{ icon: Wrench, title: 'Building effective agents', by: 'Anthropic', href: 'https://www.anthropic.com/research/building-effective-agents' },
	{ icon: Wrench, title: 'Your AI product needs evals', by: 'Hamel Husain', href: 'https://hamel.dev/blog/posts/evals/' },
	{ icon: Wrench, title: 'Effective context engineering for AI agents', by: 'Anthropic', href: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents' },
];

/* ——— FAQ ——— */

export const AGENCY_FAQ = [
	{ q: 'How much does a project cost?', a: 'It depends on the scope, so every project gets one fixed written quote after the discovery call. You never pay by the hour, and the price does not change unless you change the scope.' },
	{ q: 'Who owns the code and data?', a: 'You do. We hand over the source code and documentation at launch. Your data stays in tools and accounts you control, and private models can run on your own servers.' },
	{ q: 'What if the AI gets something wrong?', a: 'Every solution is tested on your real examples before launch, and anything risky (refunds, payments, outgoing messages) goes to a person for approval.' },
	{ q: 'How soon will we see something working?', a: 'Usually within the first two weeks. Every project has a working demo each week from the first build week, so you can steer early instead of waiting for a big reveal.' },
];
