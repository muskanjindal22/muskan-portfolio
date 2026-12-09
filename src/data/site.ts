/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — the single place to edit text, links and placeholders.
 *
 *  Anything still to be supplied is marked with `todo(...)`. Search this file
 *  for "todo(" to find every placeholder. Placeholders render on the page with
 *  a dashed outline so they are impossible to miss before launch.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** A placeholder value. Rendered visibly (dashed) by <Todo />-aware components. */
export interface Todo {
  readonly todo: true;
  readonly label: string;
}
export const todo = (label: string): Todo => ({ todo: true, label });
export const isTodo = (v: unknown): v is Todo =>
  typeof v === 'object' && v !== null && (v as Todo).todo === true;

export type Maybe<T> = T | Todo;

// ─── Identity ────────────────────────────────────────────────────────────────
export const person = {
  name: 'Muskan Jindal',
  firstName: 'Muskan',
  lastName: 'Jindal',
  title: 'WordPress Developer | Customer Success Manager | AI-Powered Web Creator',
  roles: ['WordPress Developer', 'Customer Success Manager', 'AI-Powered Web Creator'],
  employer: 'Seahawk Media Pvt. Ltd.',
  currentRole: 'Customer Success Manager + Developer',
  portraitAlt:
    'Muskan Jindal smiling, with long dark hair, wearing a bright magenta-pink shirt against a warm cream wall',
} as const;

export const seo = {
  title: 'Muskan Jindal — WordPress Developer, Customer Success Manager & AI-Powered Web Creator',
  description:
    'Muskan Jindal is a WordPress developer and Customer Success Manager at Seahawk Media with 6+ years of experience and 300+ projects handled.',
} as const;

// ─── Stats (exact figures) ───────────────────────────────────────────────────
export const stats = [
  { value: '6', suffix: '+', label: 'Years of experience' },
  { value: '300', suffix: '+', label: 'Projects handled' },
  { value: '50', suffix: '+', label: 'Happy clients' },
  { value: '20', suffix: '+', label: 'Tickets resolved' },
] as const;

// ─── Contact & social ────────────────────────────────────────────────────────
export const contact: {
  email: Maybe<string>;
  links: { label: string; href: Maybe<string> }[];
} = {
  email: todo('Add your email address'),
  links: [
    { label: 'LinkedIn', href: todo('Add your LinkedIn profile URL') },
    { label: 'GitHub', href: 'https://github.com/muskanjindal22' },
  ],
};

// ─── About (first person) ────────────────────────────────────────────────────
export const about = {
  lead: 'I build WordPress websites, and I look after the people they’re built for.',
  paragraphs: [
    'I’m Muskan. For more than six years I’ve worked at Seahawk Media, starting as a Web Developer, growing into a Senior Web Developer, and now working as a Customer Success Manager while still developing.',
    'That mix shapes how I work. I’ve handled 300+ projects, and I’ve learned that a good website is only half the job. The other half is clear communication, quick answers and making sure clients feel looked after long after launch.',
    'Lately I’ve been bringing AI-assisted tools into my workflow, using them to move faster on the routine parts so I can spend more time on the details that matter.',
  ],
} as const;

// ─── Services (only real skills) ─────────────────────────────────────────────
export const services = [
  {
    name: 'WordPress development',
    short: 'WordPress',
    body: 'Building WordPress websites from layout to launch, and keeping them working well afterwards.',
  },
  {
    name: 'Page builder sites',
    short: 'Page builders',
    body: 'Designing and building pages visually with page builders, so content stays easy to edit after handover.',
  },
  {
    name: 'Customer success & support',
    short: 'Customer success',
    body: 'Being the person clients can reach: understanding the request, keeping them updated and seeing it through to resolution.',
  },
  {
    name: 'AI-assisted development',
    short: 'AI-assisted',
    body: 'Using AI tools alongside hands-on development to speed up routine work, then reviewing everything with care.',
  },
] as const;

// ─── Selected work (placeholders until real projects are supplied) ──────────
export interface Project {
  title: Maybe<string>;
  category: Maybe<string>;
  year: Maybe<string>;
  summary: Maybe<string>;
  url: Maybe<string>;
  /** Optional screenshot in src/assets/work/. Leave undefined to show the generated poster. */
  image?: ImageMetadata;
  /** Poster colours for the generated preview. */
  tone: 'magenta' | 'peach' | 'plum' | 'cream';
}

export const projects: Project[] = [
  {
    title: todo('Project 1 name'),
    category: todo('Type, e.g. WordPress site'),
    year: todo('Year'),
    summary: todo('One-line description of the project and your role'),
    url: todo('Live URL or case study link'),
    tone: 'magenta',
  },
  {
    title: todo('Project 2 name'),
    category: todo('Type'),
    year: todo('Year'),
    summary: todo('One-line description'),
    url: todo('Link'),
    tone: 'plum',
  },
  {
    title: todo('Project 3 name'),
    category: todo('Type'),
    year: todo('Year'),
    summary: todo('One-line description'),
    url: todo('Link'),
    tone: 'peach',
  },
  {
    title: todo('Project 4 name'),
    category: todo('Type'),
    year: todo('Year'),
    summary: todo('One-line description'),
    url: todo('Link'),
    tone: 'cream',
  },
];

// ─── Career (one company, three roles) ───────────────────────────────────────
export const career = [
  {
    role: 'Web Developer',
    period: '2021–2024',
    start: '2021',
    note: 'Where it started: building WordPress websites day in, day out.',
  },
  {
    role: 'Senior Web Developer',
    period: '2025–2026',
    start: '2025',
    note: 'More responsibility on the development side, with the experience of hundreds of projects behind me.',
  },
  {
    role: 'Customer Success Manager + Developer',
    period: '2026–Present',
    start: '2026',
    note: 'Looking after clients and their success, without putting the code down.',
  },
] as const;

// ─── Skills & tools ──────────────────────────────────────────────────────────
export const skills: { group: string; items: Maybe<string>[] }[] = [
  { group: 'WordPress', items: [todo('Themes / plugins / tools you use most')] },
  { group: 'Page builders', items: [todo('Which page builders you use')] },
  { group: 'Front-end', items: [todo('Front-end technologies, e.g. languages you write')] },
  { group: 'AI tools', items: [todo('AI tools in your workflow')] },
  { group: 'Customer success', items: [todo('Support / CRM / ticketing tools you use')] },
];

// ─── Process ─────────────────────────────────────────────────────────────────
export const process = [
  {
    step: 'Listen',
    track: 'Both',
    body: 'Every project and every ticket starts the same way: understanding what the client actually needs before touching anything.',
  },
  {
    step: 'Plan',
    track: 'Development',
    body: 'Agree on structure, pages and priorities up front, so there are no surprises halfway through the build.',
  },
  {
    step: 'Build',
    track: 'Development',
    body: 'Develop in WordPress, with page builders where they fit and AI-assisted tools to speed up the repetitive parts.',
  },
  {
    step: 'Review',
    track: 'Development',
    body: 'Check the work properly on different screen sizes before anyone else has to point out a problem.',
  },
  {
    step: 'Support',
    track: 'Customer success',
    body: 'Stay reachable after launch. Clear updates, honest timelines and following each request through to the end.',
  },
] as const;

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export const faqs = [
  {
    q: 'What kinds of websites do you work on?',
    a: 'WordPress websites. That’s been the focus of my work at Seahawk Media since 2021. If you’re not sure whether your project is a fit, just ask.',
  },
  {
    q: 'How much WordPress experience do you have?',
    a: 'More than six years. I started as a Web Developer at Seahawk Media in 2021, became a Senior Web Developer in 2025, and in 2026 took on Customer Success Manager alongside development.',
  },
  {
    q: 'Which page builders and technologies do you use?',
    a: 'I work in WordPress with page builders and front-end code, choosing whichever fits the project and the client who will be editing it later.',
  },
  {
    q: 'What does your development approach look like?',
    a: 'Listen, plan, build, review, support. I like to agree on the structure early, build carefully, check the result across screen sizes, and stay around after launch.',
  },
  {
    q: 'Do you use AI-assisted tools?',
    a: 'Yes. I use AI tools to move faster on routine development tasks, and I review everything they produce myself. They speed up the work; they don’t replace the care that goes into it.',
  },
  {
    q: 'How do you handle client communication and support?',
    a: 'As a Customer Success Manager, it’s my day job. I keep clients updated, explain things without jargon and follow each request through until it’s resolved.',
  },
  {
    q: 'How can I reach you?',
    a: 'Use the contact section at the bottom of this page. Email is the quickest way, and you can find me on LinkedIn too.',
  },
] as const;
