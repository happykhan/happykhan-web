import './globals.css'
import { siteMetadata } from '@/siteMetadata'
import { feedAlternates } from '@/lib/page-metadata.mjs'
import ImageLoader from '@/components/ImageLoader'
import SiteHeader, { siteFontClassName } from './SiteHeader'
import { IBM_Plex_Mono } from 'next/font/google'

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata = {
  metadataBase: new URL(siteMetadata.url),
  title: {
    default: siteMetadata.title,
    template: '%s | Happykhan',
  },
  description: siteMetadata.description,
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'Happykhan',
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [
      {
        url: new URL(siteMetadata.image, siteMetadata.url).toString(),
        width: 800,
        height: 800,
        alt: 'Nabil-Fareed Alikhan portrait',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: siteMetadata.twitterUsername,
    creator: siteMetadata.twitterUsername,
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [new URL(siteMetadata.image, siteMetadata.url).toString()],
  },
  alternates: { types: feedAlternates },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${siteFontClassName} ${ibmPlexMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Prevent dark-mode flash of unstyled content: set initial theme before CSS paints */}
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try {
  const ls = localStorage.getItem('theme');
  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  const theme = ls ? ls : (mql.matches ? 'dark' : 'light');
  if (theme === 'dark') document.documentElement.classList.add('dark');
  document.documentElement.style.colorScheme = theme;
} catch {} })();`,
          }}
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-DM7GCD9CRW"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-DM7GCD9CRW');`,
          }}
        />
        <ImageLoader />
      </head>
      <body>
        <SiteHeader />
        <main id="main-content" className="site-main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <nav className="site-footer-links" aria-label="Site information">
              <a href="/cv">CV</a>
              <a href="/pages/contact">Contact</a>
              <a href="/rss.xml">RSS (Blog)</a>
              <a href="/rss-microbinfie.xml">RSS (MicroBinfie)</a>
              <a href="https://github.com/happykhan">GitHub</a>
              <a href="https://mstdn.science/@happykhan" rel="me">Mastodon</a>
              <a href="https://www.linkedin.com/in/nabil-fareed-alikhan/">LinkedIn</a>
            </nav>
            <p>© {new Date().getFullYear()} Nabil-Fareed Alikhan</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
