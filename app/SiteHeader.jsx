import { Source_Sans_3, Space_Grotesk } from 'next/font/google'
import DarkModeToggle from '@/components/DarkModeToggle'
import SiteNavigation from '@/components/SiteNavigation'
import styles from './home.module.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--homepage-display',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  display: 'swap',
  variable: '--homepage-body',
})

export const sitePageClassName = styles.sitePage
export const siteFontClassName = `${spaceGrotesk.variable} ${sourceSans.variable}`

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className={styles.headerInner}>
        <a className={styles.brand} href="/">
          <svg aria-hidden="true" width="27" height="18" viewBox="0 0 28 18" fill="currentColor">
            <path d="M11.9 6.8C8.7 6.2 7.3 2 3.9 2 1.9 2 1 4.5 1 8.2c0 4.2.9 7.8 3.2 7.8 3.1 0 4.8-3.7 7.7-4.7Zm4.2 0C19.3 6.2 20.7 2 24.1 2c2 0 2.9 2.5 2.9 6.2 0 4.2-.9 7.8-3.2 7.8-3.1 0-4.8-3.7-7.7-4.7Z" />
            <path d="M10.9 8.3C8.1 8 6.4 6.7 4.7 5.7m12.4 2.6c2.8-.3 4.5-1.6 6.2-2.6" fill="none" stroke="var(--cream)" strokeOpacity=".55" strokeWidth="1.15" strokeLinecap="round" />
            <path d="M11 9.8c-2.1.3-3.5 1.4-4.7 2.5M17 9.8c2.1.3 3.5 1.4 4.7 2.5" fill="none" stroke="var(--navy)" strokeOpacity=".5" strokeWidth="1.15" strokeLinecap="round" />
            <rect x="11" y="5.5" width="6" height="7" rx="1.8" stroke="var(--navy)" strokeWidth=".8" />
            <path d="M12.8 7v4" stroke="var(--cream)" strokeOpacity=".55" strokeWidth="1" strokeLinecap="round" />
          </svg>
          happykhan.com
        </a>
        <SiteNavigation />
        <DarkModeToggle />
      </div>
    </header>
  )
}
