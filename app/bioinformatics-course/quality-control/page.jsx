import { courseLessonPath, qualityControl } from '@/lib/bioinformatics-course.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import { ActivityLabel, loadQualityLessons, QualityWorkspace } from '../QualityControl'
import styles from '../quality-control.module.css'

export const metadata = pageMetadata({
  title: qualityControl.name,
  description: qualityControl.description,
  path: qualityControl.path,
  image: qualityControl.image,
})

export default async function QualityControlOverview() {
  const lessons = await loadQualityLessons()

  return (
    <QualityWorkspace lessons={lessons}>
      <div className={styles.moduleLead}>
        <h1>{qualityControl.name}</h1>
        <p>{qualityControl.description}</p>
        <a className={styles.startLink} href={courseLessonPath(lessons[0].slug)}>Start the first lesson <span aria-hidden="true">→</span></a>
        <p className={styles.setupNote}>Use a computer for the practicals. Each practical lists its software and data requirements.</p>
      </div>
      <section className={styles.sequence} aria-labelledby="module-lessons">
        <h2 id="module-lessons">Lessons</h2>
        <ol>
          {lessons.map(({ slug, title, activity }) => (
            <li key={slug}>
              <a href={courseLessonPath(slug)}>{title}</a>
              <ActivityLabel type={activity} />
            </li>
          ))}
        </ol>
      </section>
    </QualityWorkspace>
  )
}
