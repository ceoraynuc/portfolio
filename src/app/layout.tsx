import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/noto-naskh-arabic/arabic-700.css';
import './globals.css';

const url = 'https://ceorayyan.netlify.app/';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: 'Rayyan Ahmed · Full-stack & game developer',
  description: 'Rayyan Ahmed: full-stack developer, Unity game developer and founder of Raynuc, Karachi.',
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
    title: 'Rayyan Ahmed',
    description: 'Full-stack · Games · Apps',
    url,
    type: 'website',
    images: [{ url: '/img/rayyan-og.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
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
      </head>
      <body>{children}</body>
    </html>
  );
}
