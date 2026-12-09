/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — the single place to edit text, links and placeholders.
 *
 *  Anything still to be supplied is marked with `todo(...)`. Search this file
 *  for "todo(" to find every placeholder. Placeholders render on the page with
 *  a dashed outline so they are impossible to miss before launch.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import fidos from '../assets/work/fidos-fancy.jpg';
import mmc from '../assets/work/mixed-migration.jpg';
import artzone from '../assets/work/artzone4kids.jpg';
import bluetongue from '../assets/work/bluetongue.jpg';
import gravity from '../assets/work/gravity.jpg';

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
    'Muskan Jindal smiling, with long dark hair, wearing a bright magenta-pink shirt',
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
  email: 'muskanjindal3330@gmail.com',
  phone: todo('Add your phone number (optional)'),
  resume: 'muskan-jindal-resume.pdf',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muskan-jindal-649743138/' },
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

// ─── Selected work (five featured live sites) ───────────────────────────────
export interface Project {
  title: string;
  category: string;
  url: string;
  /** Short description of the site itself (taken from the live site). */
  blurb: string;
  tags: string[];
  /** Card look in the stack, and the tint behind the screenshot. */
  tone: 'light' | 'dark' | 'paper';
  tint: string;
  /** Full-page screenshot: it scrolls inside the browser frame on hover. */
  image: ImageMetadata;
}

export const projects: Project[] = [
  {
    title: 'ArtZone4Kids',
    category: 'Children’s art studio',
    url: 'https://artzone4kids.com',
    blurb: 'A children’s art studio with daily classes, Art-Play and Friday night art sessions, plus programs and bookings.',
    tags: ['Education', 'Programs', 'Schedule'],
    tone: 'light',
    tint: '#fde3cf',
    image: artzone,
  },
  {
    title: 'Fido’s Fancy',
    category: 'E-commerce',
    url: 'https://fidosfancy.com/',
    blurb: 'An online shop for pet clothes and accessories, built to keep furry friends stylish and comfortable.',
    tags: ['E-commerce', 'Online shop', 'Products'],
    tone: 'dark',
    tint: '#f0d9ee',
    image: fidos,
  },
  {
    title: 'Mixed Migration Centre',
    category: 'Research & publishing',
    url: 'https://mixedmigration.org/',
    blurb: 'A leading knowledge centre on mixed migration, sharing data, publications and analysis with policy makers.',
    tags: ['Publishing', 'Research', 'Data'],
    tone: 'paper',
    tint: '#d5ece5',
    image: mmc,
  },
  {
    title: 'Gravity Trampoline Park',
    category: 'Entertainment',
    url: 'https://gravitykokomo.com/',
    blurb: 'A trampoline park in Kokomo, Indiana, with park pictures, safety information, careers and contact details.',
    tags: ['Entertainment', 'Local business', 'Bold visuals'],
    tone: 'light',
    tint: '#fde2c4',
    image: gravity,
  },
  {
    title: 'Bluetongue Gallery',
    category: 'Art gallery',
    url: 'https://mybluetonguegallery.com/',
    blurb: 'A vibrant online home for an art gallery, its art agency and art programs.',
    tags: ['Gallery', 'Portfolio', 'Bold visuals'],
    tone: 'dark',
    tint: '#cfe9f0',
    image: bluetongue,
  },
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
  { role: 'WordPress Developer', org: 'Project Lakshya (NGO website), Mumbai', period: 'Mar 2021–Present' },
];

export const education = {
  degree: 'B.E. Computer Science and Engineering',
  school: 'Shri Shankaracharya Institute of Professional Management and Technology, Raipur',
  score: '74.2%',
  certifications: ['Core Java and Bootstrap (INNOLATE)'],
  training: ['Core Java with MySQL', 'Bootstrap with HTML and CSS'],
  interests: ['Travelling', 'Music', 'Movies', 'Diary writing', 'Volunteer work'],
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
  { group: 'AI tools', items: ['Claude Code', 'Lovable', 'Elementor AI', 'Kimi', 'MiniMax'] },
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
    a: 'Yes. I use AI tools like Claude Code, Lovable, Elementor AI, Kimi and MiniMax to move faster on routine development tasks, and I review everything they produce myself. They speed up the work; they don’t replace the care that goes into it.',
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
