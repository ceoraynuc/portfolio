import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/noto-naskh-arabic/arabic-700.css';
import '@fontsource/noto-sans-sc/700.css';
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

// Decides before first paint whether the scroll-driven "stage" mode runs.
// Reduced motion (or no JS) gets the plain stacked layout.
const boot = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion')}else{d.classList.add('calm')}}catch(e){}})();`;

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
