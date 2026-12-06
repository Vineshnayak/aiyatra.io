// AIYatra Careers — open roles for /careers. Every "Apply" button opens the
// visitor's email app with the role in the subject and a short template in the
// body; they add their own notes below it and attach a resume / CV.
// All roles are full-time, work from office (Hyderabad), freshers only.
// Add a role by adding an object to ROLES; remove it when it is filled.

import { FlaskConical, Megaphone } from 'lucide-react';
import { CONTACT_EMAIL } from './site';

export const TEAMS = [
	{ id: 'research', label: 'AI Research', icon: FlaskConical },
	{ id: 'social', label: 'Social Media & Community', icon: Megaphone },
];

export const SOCIAL_CHANNELS = ['WhatsApp', 'Discord', 'X.com', 'Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'Telegram', 'Reddit', 'Threads'];

// Every role is full-time, in the Hyderabad office, and open to fresh graduates only.
export const ROLE_TYPE = 'Full-time · Work from office · Hyderabad';
export const ELIGIBILITY = 'Freshers only';

export const ROLES = [
	{
		id: 'ai-research-engineer',
		team: 'research',
		title: 'AI Research Engineer — Language Models & Agents',
		summary: 'Train and fine-tune small open language models, build AI agents on top of them, and measure honestly what works.',
		do: [
			'Reproduce recent language-model and agent papers end to end in PyTorch',
			'Run fine-tuning, distillation and quantisation experiments on small models',
			'Build agents with tool use, planning and memory, and the harnesses that make them reliable',
			'Design evaluations for task success, cost and failure modes',
			'Publish code, model cards and write-ups, and present results to the team',
		],
		look: [
			'Fresh graduate (B.Tech, M.Tech, M.Sc or similar) with no full-time work experience',
			'Strong Python; has used PyTorch in a college or personal project',
			'Has fine-tuned a model or built an agent in a project, course or hackathon',
			'Comfortable reading arXiv papers and careful with experiments',
		],
	},
	{
		id: 'research-scientist-architectures',
		team: 'research',
		title: 'Research Scientist — Model Architectures',
		summary: 'Explore what comes after the standard transformer: attention variants, state-space models, mixture-of-experts and new positional schemes.',
		do: [
			'Run small, well-controlled architecture experiments with your mentor',
			'Implement layers from papers (e.g. MLA, MoE routing, RoPE scaling, SSM blocks)',
			'Take part in paper reading and critique sessions',
			'Write up results with runnable code',
		],
		look: [
			'Fresh graduate (B.Tech, M.Tech, M.Sc or similar) with no full-time work experience',
			'Solid linear algebra and deep-learning fundamentals',
			'A thesis, final-year project or open-source work involving neural networks',
			'Comfortable going from equations to working code',
		],
	},
	{
		id: 'ai-evaluation-researcher',
		team: 'research',
		title: 'AI Evaluation & Benchmarks Researcher',
		summary: 'Measure what models and agents can really do: build test sets, benchmarks and judging methods that people can trust.',
		do: [
			'Design evaluation datasets and scoring for language models and agents',
			'Test how reliable LLM-as-judge methods are against human labels',
			'Re-run published benchmarks and check whether the claims reproduce',
			'Maintain an open evaluation toolkit',
		],
		look: [
			'Fresh graduate (B.Tech, M.Tech, M.Sc or similar) with no full-time work experience',
			'Statistics fundamentals: variance, confidence intervals, sampling',
			'Python and data-analysis skills (pandas, notebooks, plotting)',
			'Sceptical by default, in a constructive way',
		],
	},
	{
		id: 'ai-research-intern',
		team: 'research',
		title: 'AI Research Intern',
		summary: 'For fresh graduates starting out in AI research: reproduce research papers with a mentor, from reading to running code.',
		do: [
			'Pick papers with your mentor and reproduce their key results',
			'Keep a research log of what worked and what did not',
			'Write clear summaries of each paper and your reproduction',
			'Present your work to the team',
		],
		look: [
			'Fresh graduate with no full-time work experience',
			'Python basics and curiosity about how models work inside',
			'Has completed at least one ML course or project',
		],
	},
	{
		id: 'social-media-community-manager',
		team: 'social',
		title: 'Social Media & Community Channels Manager',
		summary: 'Run AIYatra’s voice across every channel: WhatsApp, Discord, X.com, Instagram, Facebook, LinkedIn, YouTube and more. Grow the community and keep it welcoming.',
		channels: SOCIAL_CHANNELS,
		do: [
			'Own the weekly content calendar across all AIYatra channels',
			'Post event announcements, recaps, reels, carousels and threads',
			'Moderate the WhatsApp groups and Discord server; answer DMs and comments',
			'Set up Discord channels, roles and bots; keep WhatsApp communities organised',
			'Share a short monthly report: reach, growth and what worked',
		],
		look: [
			'Fresh graduate with no full-time work experience',
			'Has run a page, club or community account in college or on your own (please share links)',
			'Writes clear, friendly English; Hindi or Telugu is a plus',
			'Comfortable with Canva or CapCut, and interested in AI',
		],
	},
];

const RESEARCH_EXTRA = {
	link: '- GitHub / Google Scholar / papers or projects:',
	question: 'A paper I would like to reproduce, or a research question I care about:',
};
const SOCIAL_EXTRA = {
	link: '- Pages, clubs or accounts I have run (links):',
	question: `Channels I am most comfortable with (${SOCIAL_CHANNELS.join(', ')}, other):`,
};

/** mailto: link with the role in the subject and a fill-in template in the body. */
export function applyMail(role) {
	const team = TEAMS.find((t) => t.id === role.team);
	const extra = role.team === 'social' ? SOCIAL_EXTRA : RESEARCH_EXTRA;
	const subject = `Application: ${role.title} — AIYatra Careers`;
	const body = [
		'Hi AIYatra team,',
		'',
		`I would like to apply for the "${role.title}" role (${team.label}).`,
		'',
		'About me',
		'- Full name:',
		'- Phone / WhatsApp:',
		'- Current city:',
		'- Degree, college and year of graduation:',
		'- LinkedIn:',
		extra.link,
		'- I am a fresher with no full-time work experience: Yes',
		'- I can work full-time from the AIYatra office in Hyderabad: Yes',
		'- Earliest joining date:',
		'',
		extra.question,
		'',
		'',
		'Why I am a good fit:',
		'',
		'',
		'I have attached my resume / CV to this email.',
		'',
		'Anything else I would like to share:',
		'',
		'',
		'Thanks,',
		'',
	].join('\n');
	return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const applySubject = (role) => `Application: ${role.title} — AIYatra Careers`;
