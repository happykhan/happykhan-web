'use client'

import { useId, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { siteLinks } from './siteLinks'
import styles from './SiteNavigation.module.css'

export default function SiteNavigation() {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState(false)
  const menuId = useId()
  const button = useRef(null)

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !expanded) return
    setExpanded(false)
    button.current?.focus()
  }

  return (
    <nav aria-label="Main navigation" onKeyDown={closeOnEscape}>
      <button
        className={styles.toggle}
        type="button"
        aria-label={expanded ? 'Close menu' : 'Open menu'}
        aria-expanded={expanded}
        aria-controls={menuId}
        ref={button}
        onClick={() => setExpanded(!expanded)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d={expanded ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
        </svg>
      </button>
      <ul id={menuId} className={styles.links} data-expanded={expanded}>
        {siteLinks.map(({ href, label }) => (
          <li key={href}>
            <a href={href} aria-current={pathname === href || pathname?.startsWith(`${href}/`) ? 'page' : undefined} onClick={() => setExpanded(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
