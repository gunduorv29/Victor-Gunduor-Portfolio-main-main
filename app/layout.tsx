import type { Metadata, Viewport } from 'next';
import SiteHeader from './components/site-header';
import ScrollEffects from './components/scroll-effects';
import ToTopButton from './components/to-top-button';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Victor Gunduor | Frontend developer in Lagos, Nigeria',
  description:
    'Frontend developer in Lagos. I build React and Next.js products on Supabase and Solana. Read the Ghonsi Proof case study and my other shipped work.',
  authors: [{ name: 'Victor Gunduor' }],
  creator: 'Victor Gunduor',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large'
    }
  },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Victor Gunduor',
    title: 'Victor Gunduor | Frontend developer in Lagos',
    description:
      'I build React and Next.js products on Supabase and Solana, and I explain what I build in writing and on video.',
    url: '/',
    locale: 'en_NG'
  },
  twitter: {
    card: 'summary',
    title: 'Victor Gunduor | Frontend developer in Lagos',
    description:
      'I build React and Next.js products on Supabase and Solana, and I explain what I build in writing and on video.'
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }]
  }
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#18181b' }
  ]
};

const themeScript = `(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  try {
    var theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    }
  } catch (error) {}
  try {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('anim');
  } catch (error) {}
})();`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Victor Gunduor',
      alternateName: 'Lord Gundu',
      jobTitle: 'Frontend developer',
      description:
        'Frontend developer in Lagos, Nigeria, building React and Next.js products on Supabase and Solana.',
      email: 'Gunduorv29@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lagos',
        addressCountry: 'NG'
      },
      knowsAbout: ['Frontend development', 'React', 'Next.js', 'Supabase', 'Solana', 'Technical writing'],
      sameAs: [
        'https://github.com/gunduorv29',
        'https://x.com/Lordgunduor',
        'https://www.linkedin.com/in/victor-gunduor-1b1781274'
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'Ghonsi Proof',
        url: 'https://ghonsiproof.com'
      }
    }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/anton-latin-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/manrope-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="site-grain" aria-hidden="true" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:font-bold focus:text-zinc-900"
        >
          Skip to content
        </a>

        <SiteHeader />

        {children}

        <ToTopButton />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ScrollEffects />
      </body>
    </html>
  );
}
