import DarkModeToggle from '@/components/DarkModeToggle'
import { courseLessonPath, coursePath, qualityControl } from '@/lib/bioinformatics-course.mjs'
import { readPostMetadata } from '@/lib/content.mjs'
import { sitePageClassName } from '../SiteHeader'
import siteStyles from '../home.module.css'
import MobileModuleContents from './MobileModuleContents'
import styles from './quality-control.module.css'

export function loadQualityLessons() {
  return Promise.all(qualityControl.lessons.map(async (slug) => {
    const { title } = await readPostMetadata(slug)
    return { slug, title, activity: qualityControl.activities[slug] }
  }))
}

export function ActivityLabel({ type }) {
  const shapes = {
    'Worked example': 'M3 4h18v16H3zM3 9h18M3 14h18m-11-5v11',
    Reading: 'M12 6c-3-2-6-2-9-2v14c3 0 6 0 9 2 3-2 6-2 9-2V4c-3 0-6 0-9 2zm0 0v14',
    Practical: 'M3 4h18v13H3zm5 17h8m-4-4v4M7 8l2 2-2 2m5 1h4',
    Reference: 'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h4',
  }

  return (
    <span className={styles.activity} data-practical={type === 'Practical'}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={shapes[type]} />
      </svg>
      {type}
    </span>
  )
}

function QualityOutline({ lessons, currentSlug }) {
  return (
    <nav className={styles.outline} aria-label="Quality Control module">
      <a className={styles.allModules} href={coursePath}>← All modules</a>
      <a className={styles.outlineOverview} href={qualityControl.path} aria-current={currentSlug ? undefined : 'page'}>
        Quality Control overview
      </a>
      <ol>
        {lessons.map(({ slug, title }) => (
          <li key={slug}><a href={courseLessonPath(slug)} aria-current={slug === currentSlug ? 'page' : undefined}>{title}</a></li>
        ))}
      </ol>
    </nav>
  )
}

export function TrainingHeader() {
  return (
    <header className={styles.bar}>
      <a className={styles.brand} href={coursePath}>happykhan.com <span>Training</span></a>
      <div className={styles.barTools}>
        <a href="/">Main site <span aria-hidden="true">↗</span></a>
        <DarkModeToggle />
      </div>
    </header>
  )
}

export function QualityWorkspace({ lessons, currentSlug, pageOutline, children }) {
  return (
    <div className={`${sitePageClassName} ${styles.workspace}`}>
      <a className={siteStyles.skip} href="#quality-content">Skip to content</a>
      <TrainingHeader />
      <div className={styles.workspaceGrid}>
        <aside className={styles.sidebar}><QualityOutline lessons={lessons} currentSlug={currentSlug} /></aside>
        <MobileModuleContents pageOutline={pageOutline}>
          <QualityOutline lessons={lessons} currentSlug={currentSlug} />
        </MobileModuleContents>
        <div id="quality-content" className={styles.workspaceContent} tabIndex={-1}>
          <nav className={styles.breadcrumb} aria-label="Course location">
            <a href={coursePath}>Bioinformatics Course</a>
            <span aria-hidden="true">/</span>
            {currentSlug ? <a href={qualityControl.path}>Quality Control</a> : <span>Quality Control</span>}
          </nav>
          {children}
        </div>
      </div>
    </div>
  )
}
