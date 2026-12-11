'use client'

import styles from './quality-control.module.css'

export default function MobileModuleContents({ pageOutline, children }) {
  function closeForSectionJump(event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (event.target.closest('a[href^="#"]')) event.currentTarget.open = false
  }

  return (
    <details className={styles.mobileOutline} onClick={closeForSectionJump}>
      <summary>{pageOutline ? 'Contents' : 'Module contents'}</summary>
      {pageOutline ? (
        <div className={styles.combinedContents}>
          {pageOutline}
          <p className={styles.contentsLabel}>Module lessons</p>
          {children}
        </div>
      ) : children}
    </details>
  )
}
