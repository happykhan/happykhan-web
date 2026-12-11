'use client'

import { useRef } from 'react'
import styles from './quality-control.module.css'

export default function QualityPreview({ children }) {
  const dialog = useRef(null)

  return (
    <>
      <button type="button" aria-label="Preview module" className={`${styles.action} ${styles.previewButton}`} onClick={() => dialog.current.showModal()}>Preview</button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="quality-preview-title">
        <form method="dialog" className={styles.close}>
          <button type="submit" aria-label="Close preview">×</button>
        </form>
        {children}
      </dialog>
    </>
  )
}
