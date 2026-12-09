/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — the single place to edit text, links and placeholders.
 *
 *  Anything still to be supplied is marked with `todo(...)`. Search this file
 *  for "todo(" to find every placeholder. Placeholders render on the page with
 *  a dashed outline so they are impossible to miss before launch.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import avaso from '../assets/work/avaso.jpg';
import fidos from '../assets/work/fidos-fancy.jpg';
import iaml from '../assets/work/iaml.jpg';
import dramas from '../assets/work/chasing-dramas.jpg';
import mmc from '../assets/work/mixed-migration.jpg';
import artzone from '../assets/work/artzone4kids.jpg';
import semper from '../assets/work/semperverus.jpg';
import bike from '../assets/work/go-by-bike.jpg';
import albion from '../assets/work/albion-classes.jpg';
import gravity from '../assets/work/gravity.jpg';
import bluetongue from '../assets/work/bluetongue.jpg';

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
  location: 'Raipur, India',
  availability: 'Open to freelance, agency and job offers',
  intro: 'I build and deliver WordPress websites faster, with AI tools working alongside hands-on development, and I look after clients from first call to long after launch.',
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
  phone: Maybe<string>;
  resume: Maybe<string>;
  links: { label: string; href: Maybe<string> }[];
} = {
  email: todo('Add your email address'),
  phone: todo('Add your phone number (optional)'),
  resume: todo('Add a link to your résumé PDF'),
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
    body: 'Responsive sites from Figma or PSD designs and client requirements: built, customised and maintained.',
    tags: ['Gutenberg', 'WooCommerce', 'Custom post types', 'Custom templates'],
  },
  {
    name: 'Page builder sites',
    body: 'Elementor, WPBakery, Divi, Avada and more, built so clients can keep editing their own content after handover.',
    tags: ['Elementor', 'WPBakery', 'Divi', 'Avada'],
  },
  {
    name: 'Customer success & project management',
    body: 'Requirement analysis, client calls, task coordination, progress reporting, documentation and handoff.',
    tags: ['Client calls', 'Reporting', 'Handoff'],
  },
  {
    name: 'AI-assisted building',
    body: 'Websites built with AI tools in the workflow, to get from brief to working site faster, reviewed by hand.',
    tags: ['AI-built sites', 'Faster delivery'],
  },
] as const;

/** Capabilities shown alongside services (from real project work). */
export const capabilities = [
  { name: 'Membership & directory', body: 'Ultimate Member account templates and an Elementor directory page.' },
  { name: 'WooCommerce', body: 'Add-to-cart flows, subscriptions and time-slot features.' },
  { name: 'Registration & forms', body: 'OTP verification with SMS Alert, and Elementor forms.' },
  { name: 'Custom content', body: 'Custom post types, including a Pods-based CPT.' },
] as const;

// ─── Selected work ───────────────────────────────────────────────────────────
export type ProjectKind = 'ai' | 'shop' | 'reg' | 'dir' | 'other';
export const projectFilters: { key: ProjectKind | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'ai', label: 'AI-built' },
  { key: 'shop', label: 'E-commerce' },
  { key: 'reg', label: 'Registration' },
  { key: 'dir', label: 'Directory' },
  { key: 'other', label: 'Other' },
];

export interface Project {
  title: string;
  category: string;
  kind: ProjectKind;
  url: string;
  /** Full-page screenshot: it scrolls inside the frame on hover. */
  image: ImageMetadata;
}

export const projects: Project[] = [
  { title: 'AVASO', category: 'AI-built', kind: 'ai', url: 'https://avasostaging.kinsta.cloud/', image: avaso },
  { title: 'Fido’s Fancy', category: 'E-commerce', kind: 'shop', url: 'https://fidosfancy.com/', image: fidos },
  { title: 'IAML', category: 'Registration', kind: 'reg', url: 'https://www.iaml.info/', image: iaml },
  { title: 'Chasing Dramas', category: 'Directory', kind: 'dir', url: 'https://www.chasingdramas.com/', image: dramas },
  { title: 'Mixed Migration Centre', category: 'Research and publishing', kind: 'other', url: 'https://mixedmigration.org/', image: mmc },
  { title: 'ArtZone4Kids', category: 'Children’s art studio', kind: 'other', url: 'https://artzone4kids.com', image: artzone },
  { title: 'SemperVerus', category: 'AI-built', kind: 'ai', url: 'https://semperverus.com/', image: semper },
  { title: 'Go By Bike', category: 'AI-built', kind: 'ai', url: 'https://www.gobybikepdx.com/', image: bike },
  { title: 'Albion Classes', category: 'Education', kind: 'other', url: 'https://albionclasses.com/', image: albion },
  { title: 'Gravity Trampoline Park', category: 'Entertainment', kind: 'other', url: 'https://gravitykokomo.com/', image: gravity },
  { title: 'Bluetongue Gallery', category: 'Art gallery', kind: 'other', url: 'https://mybluetonguegallery.com/', image: bluetongue },
];

/** More live sites (no screenshots). */
export const moreSites = [
  'en.fit-ift.org',
  'inapp.com',
  'moranlogistics.com',
  'indiahoney.org',
  'weddingsbypamela.com',
  'spearity.com',
  'dotkrause.com',
  'revatikhattar.com',
  'highmountainyouth.org',
  'soma-accountants.ca',
  'lobiondolaw.com',
  'alkpositive.org.au',
  'kansaszencenter.org',
  'morgancreekfoundation.org',
  'polyhymniasings.org',
  'privatetoursofnyc.com',
  'golfrangenetting.com',
  'valleydrillinginc.com',
  'fabiolavelasquezphotography.com',
  'canyonroadarts.com',
];

// ─── Career (Seahawk Media: one company, three roles) ───────────────────────
export const career = [
  {
    role: 'Web Developer',
    period: '2021–2024',
    start: '2021',
    note: 'Joined Seahawk Media in April 2021, turning Figma and PSD designs into responsive WordPress sites.',
  },
  {
    role: 'Senior Web Developer',
    period: '2025–2026',
    start: '2025',
    note: 'More ownership of builds and project delivery, with hundreds of projects behind me.',
  },
  {
    role: 'Customer Success Manager + Developer',
    period: '2026–Present',
    start: '2026',
    note: 'Looking after clients and their success, without putting the code down.',
  },
] as const;

export const earlier: { role: string; org: string; period: Maybe<string> }[] = [
  { role: 'Frontend Developer Intern', org: 'Widhya', period: 'Aug–Oct 2020' },
  { role: 'WordPress Developer', org: 'Project Lakshya (NGO)', period: todo('Dates') },
];

export const education = {
  degree: 'B.E. Computer Science and Engineering',
  school: 'Shri Shankaracharya Institute of Professional Management and Technology, Raipur',
  score: '74.2%',
  certifications: ['Core Java and Bootstrap (INNOLATE)'],
  languages: [
    { name: 'English', level: 'Full professional' },
    { name: 'Hindi', level: 'Native' },
    { name: 'Marwadi', level: 'Elementary' },
  ],
} as const;

/** Kinds of sites from the résumé profile. */
export const siteTypes = ['Corporate', 'Multilingual', 'E-commerce', 'Directory', 'Job portal', 'Forum', 'Healthcare', 'Legal'];

// ─── Skills & tools ──────────────────────────────────────────────────────────
export const skills: { group: string; items: Maybe<string>[] }[] = [
  {
    group: 'WordPress',
    items: ['WordPress', 'Gutenberg', 'WooCommerce', 'Custom page templates', 'Custom post types (Pods)'],
  },
  { group: 'Page builders', items: ['Elementor', 'WPBakery', 'Divi', 'Avada', 'Greenshift', 'Webflow', 'BoldGrid'] },
  {
    group: 'Front-end',
    items: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap', 'Responsive design', 'Cross-browser testing'],
  },
  {
    group: 'Integrations',
    items: ['Basic PHP', 'Third-party plugins', 'Forms', 'Membership', 'Directory', 'Subscription flows'],
  },
  { group: 'AI tools', items: [todo('List the AI tools in your workflow')] },
  {
    group: 'Client success',
    items: ['Requirement analysis', 'Client calls', 'Task coordination', 'Progress reporting', 'Documentation & handoff'],
  },
];

// ─── Process ─────────────────────────────────────────────────────────────────
export const process = [
  { step: 'Discovery', track: 'Customer success', body: 'Requirement analysis and a first call to understand what the client actually needs.' },
  { step: 'Planning', track: 'Both', body: 'Structure, pages, priorities and tasks agreed up front, so there are no surprises mid-build.' },
  { step: 'Design / build with AI', track: 'Development', body: 'Building in WordPress from Figma or PSD, with AI tools speeding up the repetitive parts.' },
  { step: 'Review', track: 'Development', body: 'Responsive and cross-browser testing before anyone else has to point out a problem.' },
  { step: 'Launch', track: 'Both', body: 'Going live with documentation and a proper handoff, so the client can run their own site.' },
  { step: 'Support', track: 'Customer success', body: 'Staying reachable after launch: clear updates, progress reporting and following each request through.' },
] as const;

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export const faqs = [
  {
    q: 'What kinds of websites do you work on?',
    a: 'WordPress websites of many kinds: corporate, multilingual, e-commerce, directory, job portal, forum, healthcare and legal sites. If you’re not sure whether your project is a fit, just ask.',
  },
  {
    q: 'How much WordPress experience do you have?',
    a: 'More than six years. I started as a Web Developer at Seahawk Media in 2021, became a Senior Web Developer in 2025, and in 2026 took on Customer Success Manager alongside development.',
  },
  {
    q: 'Which page builders and technologies do you use?',
    a: 'Elementor, WPBakery, Divi, Avada, Greenshift, Webflow and BoldGrid, plus Gutenberg and WooCommerce. On the front end: HTML5, CSS3, JavaScript, jQuery and Bootstrap, with basic PHP for integrations.',
  },
  {
    q: 'What does your development approach look like?',
    a: 'Discovery, planning, design and build with AI, review, launch and support. I agree the structure early, build from your Figma or PSD designs, test across screens and browsers, and stay around after launch.',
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
    a: 'Use the contact section at the bottom of this page. I’m open to freelance, agency and job offers.',
  },
] as const;
