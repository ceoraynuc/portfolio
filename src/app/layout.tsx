import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/noto-naskh-arabic/arabic-700.css';
import './globals.css';

import { SITE_URL } from '@/lib/site';

const title = 'Rayyan Ahmed · Full-stack & game developer';
const description =
  'Rayyan Ahmed: full-stack developer, Unity and Babylon.js game developer and founder of Raynuc, from Karachi, Pakistan. Projects, games, apps and CV.';

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: title, template: '%s · Rayyan Ahmed' },
  description,
  applicationName: 'Rayyan Ahmed',
  authors: [{ name: 'Rayyan Ahmed', url: SITE_URL }],
  creator: 'Rayyan Ahmed',
  keywords: [
    'Rayyan Ahmed', 'ceoraynuc', 'Raynuc', 'full-stack developer', 'game developer',
    'Next.js', 'React', 'Unity', 'Babylon.js', 'Flutter', 'Laravel', 'Karachi', 'Pakistan', 'portfolio',
  ],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title,
    description: 'Full-stack · Games · Apps. Projects, 3D games and apps by Rayyan Ahmed.',
    url: '/',
    siteName: 'Rayyan Ahmed',
    locale: 'en_PK',
    type: 'profile',
    firstName: 'Rayyan',
    lastName: 'Ahmed',
    images: [{ url: '/img/rayyan-og.jpg', width: 1200, height: 630, alt: 'Rayyan Ahmed' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: 'Full-stack · Games · Apps',
    images: ['/img/rayyan-og.jpg'],
  },
  category: 'technology',
};

// Structured data: tells Google who this site is about (name, job, links), which helps
// it show the name, photo and profile links for searches of "Rayyan Ahmed".
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Rayyan Ahmed',
      alternateName: 'ceoraynuc',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/img/rayyan-og.jpg`,
      jobTitle: 'Full-stack & game developer',
      worksFor: { '@type': 'Organization', name: 'Raynuc' },
      address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
      knowsAbout: ['Web development', 'Game development', 'Next.js', 'Unity', 'Flutter', 'Laravel'],
      sameAs: [
        'https://github.com/ceoraynuc',
        'https://www.linkedin.com/in/ceoraynuc/',
        'https://www.instagram.com/developer.rayyan',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Rayyan Ahmed',
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: '#ECEDEF',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

// Runs before React hydrates.
// 1) Netlify's edge inserts an HTML comment ("This site is hosted on Netlify…") into <head>.
//    React sees an unexpected node, throws hydration error #418 and re-renders the page, which
//    wiped the "motion" class and left the plain stacked page. Remove comment nodes in <head> first.
// 2) Decide whether the scroll-driven stage runs (reduced motion gets the stacked layout).
const boot = `(function(){try{var h=document.head;if(h){for(var n=h.firstChild;n;){var x=n.nextSibling;if(n.nodeType===8||(n.nodeType===3&&!/\\S/.test(n.nodeValue)))h.removeChild(n);n=x}}}catch(e){}try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion')}else{d.classList.add('calm')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
