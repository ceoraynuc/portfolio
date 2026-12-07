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
};

export const projects: Project[] = [
  { name: 'UZMIYA', kind: 'Fashion store', img: '/img/uzmiya.webp', alt: 'UZMIYA online store home page', tags: ['JavaScript SPA', 'PHP', 'JSON API'], href: 'https://uzmiya.great-site.net', cta: 'Live site' },
  { name: 'Statanex', kind: 'Research SaaS', img: '/img/statanex.webp', alt: 'Statanex systematic review platform', tags: ['Next.js', 'Laravel', 'MySQL'], href: 'https://statanex.com/', cta: 'Live site' },
  { name: 'Pansari Inn', kind: 'Herbal store', img: '/img/pansari-inn.webp', alt: 'Pansari Inn product catalogue', tags: ['Next.js', 'E-commerce'], href: 'https://www.pansariinn.pk/shop', cta: 'Live site' },
  { name: 'Raynuc AI', kind: 'AI chatbot', img: '/img/raynuc-ai.webp', alt: 'Raynuc AI chat interface', tags: ['JavaScript', 'Vite'], href: 'https://raynuc.vercel.app/', cta: 'Live site' },
  { name: 'CareerChat', kind: 'Career assistant', img: '/img/careerchat.webp', alt: 'CareerChat counselling chatbot', tags: ['JavaScript', 'Bootstrap'], href: 'https://careerchat.netlify.app/', cta: 'Live site' },
  { name: 'Saadoova', kind: 'Watch shop', img: '/img/saadoova.webp', alt: 'Saadoova watch shop hero', tags: ['HTML', 'CSS', 'JavaScript'], href: 'https://saadoova.netlify.app/', cta: 'Live site' },
  { name: 'BoxNBow', kind: 'Gift store', img: '/img/boxnbow.webp', alt: 'BoxNBow arts and stationery logo', tags: ['PHP', 'MySQL'], href: 'https://drive.google.com/file/d/19yAeV945_WEBpqELIVlM0nqWra8oMzWI/view', cta: 'Watch demo' },
  { name: 'Unit Digit', kind: 'Math tool', img: '/img/unit-digit.webp', alt: 'Unit Place Digit Calculator', tags: ['JavaScript', 'Bootstrap'], href: 'https://unitdigitcalculator.vercel.app/', cta: 'Live site' },
];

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
  { id: 'stack', label: 'Stack' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
