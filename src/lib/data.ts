// All content comes from Rayyan's previous site (index.html, cv/cv.html). Nothing invented.

export const person = {
  first: 'Rayyan',
  last: 'Ahmed',
  roles: ['Full-stack', 'Games', 'Apps'],
  email: 'devrayyan1@gmail.com',
  phone: '+92 318 2764132',
  phoneHref: 'tel:+923182764132',
  city: 'Karachi, Pakistan',
  github: 'https://github.com/ceoraynuc',
  githubLabel: 'ceoraynuc',
  linkedin: 'https://www.linkedin.com/in/ceoraynuc/',
  linkedinLabel: 'in/ceoraynuc',
  instagram: 'https://www.instagram.com/developer.rayyan',
  threads: 'https://www.threads.com/@itx__rayyan_ahmed',
  cv: '/cv.pdf',
};

export const hellos = [
  { text: 'Hello', lang: 'en' },
  { text: 'سلام', lang: 'ur', dir: 'rtl' },
  { text: 'مرحبا', lang: 'ar', dir: 'rtl' },
  { text: 'ست سری اکال', lang: 'pnb', dir: 'rtl' },
  { text: '你好', lang: 'zh' },
  { text: 'Hola', lang: 'es' },
  { text: 'Bonjour', lang: 'fr' },
  { text: 'Hello.', lang: 'en' },
] as const;

export const skillsA = ['Laravel', 'Next.js', 'Unity 3D', 'PHP', 'React', 'MySQL', 'C#'];
export const skillsB = ['Flutter', 'Blender', 'Tailwind', 'Node.js', 'Firebase', 'REST APIs', 'Dart'];

export const chips = [
  { t: 'Laravel', c: 'ember' }, { t: 'Next.js', c: 'ink' }, { t: 'Unity 3D', c: 'cobalt' },
  { t: 'PHP', c: 'lemon' }, { t: 'React', c: 'sky' }, { t: 'MySQL', c: 'ember' },
  { t: 'C#', c: 'ink' }, { t: 'Flutter', c: 'cobalt' }, { t: 'Blender', c: 'lemon' },
  { t: 'Tailwind', c: 'sky' }, { t: 'Node.js', c: 'ember' }, { t: 'Firebase', c: 'lemon' },
  { t: 'Game AI', c: 'cobalt' }, { t: '3D modeling', c: 'sand' },
] as const;

export type Project = {
  name: string;
  kind: string;
  img: string;
  alt: string;
  tags: string[];
  href: string;
  cta: string;
  /** Optional second link (source code, APK). */
  alt2?: { href: string; label: string };
};

const GH = 'https://github.com/ceoraynuc';

/** Featured work, strongest first (AI + full stack + mobile + 3D). */
export const projects: Project[] = [
  { name: 'Raynuc Learning', kind: 'AI test prep', img: '/img/raynuc-learning.webp', alt: 'Raynuc Learning home page with a practice question and the Raynuc AI panel', tags: ['Next.js', 'Laravel', 'AI tutor'], href: 'https://raynuclearning.vercel.app', cta: 'Live site', alt2: { href: `${GH}/raynuclearning`, label: 'Code' } },
  { name: 'MK Volunteers', kind: 'Education portal', img: '/img/mkv-portal.webp', alt: 'MK Volunteers portal landing page', tags: ['Next.js', 'Express', 'MongoDB'], href: `${GH}/frontendatmkv`, cta: 'Code' },
  { name: 'Kharcha Kro', kind: 'Money tracker app', img: '/img/kharcha-kro.webp', alt: 'Kharcha Kro app cover', tags: ['Flutter', 'iOS', 'Android'], href: `${GH}/kharchakro`, cta: 'Code' },
  { name: 'UZMIYA 3D', kind: '3D fashion store', img: '/img/uzmiya-3d.webp', alt: 'UZMIYA 3D store with clothes on a rail', tags: ['React', 'Three.js', 'R3F'], href: 'https://ceoraynuc.github.io/uzmiya-3d/', cta: 'Live site', alt2: { href: `${GH}/uzmiya-3d`, label: 'Code' } },
  { name: 'Statanex', kind: 'Research SaaS', img: '/img/statanex.webp', alt: 'Statanex systematic review platform', tags: ['Next.js', 'Laravel', 'MySQL'], href: 'https://statanex.com/', cta: 'Live site' },
  { name: 'Delegate Suite', kind: 'Model UN platform', img: '/img/tds.webp', alt: 'The Delegate Suite Model UN listings', tags: ['JavaScript', 'Postgres plan'], href: 'https://tds-two-zeta.vercel.app', cta: 'Live site', alt2: { href: `${GH}/tds`, label: 'Code' } },
  { name: 'TCF tribute', kind: 'Unofficial concept', img: '/img/tcf-concept.webp', alt: 'Unofficial student concept site about The Citizens Foundation', tags: ['React', 'GSAP', 'Leaflet'], href: 'https://ceoraynuc.github.io/tcf-web/', cta: 'Live site', alt2: { href: `${GH}/tcf-web`, label: 'Code' } },
  { name: 'Raynuc AI', kind: 'AI chatbot', img: '/img/raynuc-ai.webp', alt: 'Raynuc AI chat interface', tags: ['JavaScript', 'Vite'], href: 'https://raynuc.vercel.app/', cta: 'Live site' },
  { name: 'CareerChat', kind: 'Career assistant', img: '/img/careerchat.webp', alt: 'CareerChat counselling chatbot', tags: ['JavaScript', 'Bootstrap'], href: 'https://careerchat.netlify.app/', cta: 'Live site' },
];

/** Smaller work, shown as a compact list. */
export const moreWork: { name: string; kind: string; href: string }[] = [
  { name: 'Pansari Inn', kind: 'Herbal store', href: 'https://www.pansariinn.pk/shop' },
  { name: 'Saadoova', kind: 'Watch shop', href: 'https://saadoova.netlify.app/' },
  { name: 'BoxNBow', kind: 'Gift store', href: 'https://drive.google.com/file/d/19yAeV945_WEBpqELIVlM0nqWra8oMzWI/view' },
  { name: 'Unit Digit', kind: 'Math tool', href: 'https://unitdigitcalculator.vercel.app/' },
  { name: 'Cheese Escape', kind: 'Unity game', href: '/downloads/the-great-cheese-escape.apk' },
];

export type Game = { n: number; name: string; tag: string; img: string; apk: string };
const REL = `${GH}/android_games_phase/releases/tag`;
/** 3D Android games (Babylon.js + Capacitor). Only games with a real APK release. */
export const games: Game[] = [
  { n: 1, name: 'Lava Escape 3D', tag: 'Volcano story run', img: '/img/game-lava-escape.webp', apk: `${REL}/01-lava-escape-3d` },
  { n: 2, name: 'Ball Run 3D', tag: 'Neon night racing', img: '/img/game-ball-run.webp', apk: `${REL}/02-ball-run-3d` },
  { n: 3, name: 'Floor Is Disappearing', tag: 'Game-show chaos', img: '/img/game-floor.webp', apk: `${REL}/03-floor-is-disappearing` },
  { n: 4, name: 'Mini Golf World', tag: 'Storybook golf', img: '/img/game-mini-golf.webp', apk: `${REL}/04-mini-golf-world` },
  { n: 5, name: 'Tower Climber', tag: 'Castle climb', img: '/img/game-tower.webp', apk: `${REL}/05-tower-climber` },
  { n: 6, name: 'Treasure Island', tag: 'Island puzzles', img: '/img/game-treasure.webp', apk: `${REL}/06-treasure-island` },
];
export const gamesPlanned = 10;
export const gamesRepo = `${GH}/android_games_phase`;

export const steps = [
  { n: '01', word: 'Idea', label: 'Idea' },
  { n: '02', word: 'Design', label: 'Design' },
  { n: '03', word: 'Code', label: 'Code' },
  { n: '04', word: 'Ship', label: 'Ship' },
];

export type StackItem = { name: string; note: string; tag: string; icon: string; preview?: string; previewAlt?: string };
export const stack: StackItem[] = [
  { name: 'Laravel', note: 'Backends & APIs', tag: 'Web', icon: 'La', preview: '/img/statanex.webp', previewAlt: 'Statanex' },
  { name: 'Next.js', note: 'Fast frontends', tag: 'Web', icon: 'Nx', preview: '/img/pansari-inn.webp', previewAlt: 'Pansari Inn' },
  { name: 'PHP + MySQL', note: 'Stores & data', tag: 'Web', icon: 'Ph', preview: '/img/uzmiya.webp', previewAlt: 'UZMIYA' },
  { name: 'JavaScript', note: 'Apps & chatbots', tag: 'Web', icon: 'Js', preview: '/img/raynuc-ai.webp', previewAlt: 'Raynuc AI' },
  { name: 'React + Tailwind', note: 'Interfaces', tag: 'Web', icon: 'Re' },
  { name: 'Node + Express', note: 'REST APIs', tag: 'Web', icon: 'No' },
  { name: 'Unity 6 + C#', note: 'Android 3D games', tag: 'Games', icon: 'U', preview: '/img/cheese-escape-icon.webp', previewAlt: 'The Great Cheese Escape' },
  { name: 'Blender', note: 'Model · shade · render', tag: '3D', icon: 'Bl' },
  { name: 'Flutter + Dart', note: 'Cross-platform apps', tag: 'Apps', icon: 'Fl' },
  { name: 'Firebase', note: 'Auth & data', tag: 'Apps', icon: 'Fb' },
];

export const journey = [
  { when: '2023 – now', what: 'Founder & CEO', where: 'Raynuc', kind: 'work' },
  { when: 'Dec 25 – May 26', what: 'Frontend Developer', where: 'Ilmorix', kind: 'work' },
  { when: 'Sep 24 – Jan 25', what: 'Founder', where: 'Matjar', kind: 'work' },
  { when: 'Aug 26 – now', what: 'BS Software Eng.', where: 'FAST-NUCES', kind: 'study' },
  { when: 'Jun 26', what: 'HSSC-II Pre-Eng.', where: 'TCF College', kind: 'study' },
  { when: 'May 26', what: 'ADISE Diploma', where: 'Aptech Orangi', kind: 'study' },
  { when: '2024', what: 'Flutter & Dart', where: 'BanoQabil 3.0', kind: 'study' },
  { when: '2023', what: 'Digital Marketing', where: 'BanoQabil 2.0', kind: 'study' },
];

export const places = [
  { id: 'karachi', name: 'Karachi', note: 'Home base', detail: 'Pakistan' },
  { id: 'orangi', name: 'Orangi', note: 'Aptech diploma', detail: 'Karachi' },
  { id: 'nigeria', name: 'Nigeria', note: 'Raynuc team · 40+', detail: 'Remote' },
] as const;

export const quotes = [
  // Verbatim excerpts from the testimonials on the previous site.
  { q: 'Rayyan is a passionate full stack developer.', who: 'Syed Saad', role: 'Reviewer' },
  { q: 'Working with Rayyan was amazing.', who: 'Muhammad Ali Solaman', role: 'Nigeria' },
  { q: 'He is fast, reliable…', who: 'Aleeman', role: 'Nigeria' },
  { q: 'Rayyan’s work ethic and tech knowledge are impressive.', who: 'Anonymous', role: 'Client' },
];

export const stats = [
  { v: '40+', l: 'Team' },
  { v: '9', l: 'Shipped' },
  { v: '2023', l: 'Founder since' },
];

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'lab', label: 'Lab' },
  { id: 'games', label: 'Games' },
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
