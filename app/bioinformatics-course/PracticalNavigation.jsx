import { courseLessonPath, qualityControl } from '@/lib/bioinformatics-course.mjs'
import styles from './practical.module.css'

export function PracticalOutline({ headings, inMenu = false }) {
  return (
    <nav className={inMenu ? styles.menuOutline : styles.desktopOutline} aria-label="On this page">
      <p>On this page</p>
      <ul className={styles.outlineList}>
        {headings.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
      </ul>
    </nav>
  )
}

export function PracticalFooter({ previous, next }) {
  return (
    <nav className={styles.footer} aria-label="Lesson navigation">
      <a href={courseLessonPath(previous.slug)} aria-label={`Previous lesson: ${previous.title}`}><span aria-hidden="true">←</span> Previous</a>
      <a href={qualityControl.path}>Module overview</a>
      <a href={courseLessonPath(next.slug)} aria-label={`Next lesson: ${next.title}`}>Next lesson <span aria-hidden="true">→</span></a>
    </nav>
  )
}
