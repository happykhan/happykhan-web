import PublishedArticle from '@/components/PublishedArticle'
import { courseLessonPath, courseLessonSlugs, coursePath, findCourseSection, qualityControl } from '@/lib/bioinformatics-course.mjs'
import { readPost, readPostMetadata } from '@/lib/content.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import styles from '../course.module.css'
import qualityStyles from '../quality-control.module.css'
import { ActivityLabel, loadQualityLessons, QualityWorkspace } from '../QualityControl'
import { PracticalFooter, PracticalOutline } from '../PracticalNavigation'
import practicalStyles from '../practical.module.css'

export const dynamicParams = false

export function generateStaticParams() {
  return courseLessonSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { title, description, banner } = await readPostMetadata(slug)
  return pageMetadata({ title, description, path: courseLessonPath(slug), image: banner, type: 'article' })
}

export default async function LessonPage({ params }) {
  const { slug } = await params
  const { id, title, lessons } = findCourseSection(slug)
  const position = lessons.indexOf(slug)
  const previous = lessons[position - 1]
  const next = lessons[position + 1]

  if (id === qualityControl.id) {
    const activity = qualityControl.activities[slug]
    const showPracticalNavigation = activity === 'Practical'
    const [data, outline] = await Promise.all([
      readPost(slug, { withOutline: showPracticalNavigation }),
      loadQualityLessons(),
    ])
    const lessonClass = showPracticalNavigation
      ? `${qualityStyles.lesson} ${practicalStyles.practical}`
      : qualityStyles.lesson
    return (
      <QualityWorkspace
        lessons={outline}
        currentSlug={slug}
        pageOutline={showPracticalNavigation ? <PracticalOutline headings={data.headings} inMenu /> : undefined}
      >
        <div className={lessonClass}>
          <div className={qualityStyles.lessonMeta}>
            <ActivityLabel type={activity} />
            <span>Lesson {position + 1} of {lessons.length}</span>
          </div>
          <PublishedArticle
            slug={slug}
            data={data}
            outline={showPracticalNavigation && <PracticalOutline headings={data.headings} />}
          >
            {showPracticalNavigation ? (
              <PracticalFooter previous={outline[position - 1]} next={outline[position + 1]} />
            ) : (
              <nav className={qualityStyles.lessonLinks} aria-label="Lesson navigation">
                <a href={qualityControl.path}>Module overview</a>
                {previous && <a href={courseLessonPath(previous)}>← {outline[position - 1].title}</a>}
                {next && <a href={courseLessonPath(next)}>{outline[position + 1].title} →</a>}
              </nav>
            )}
          </PublishedArticle>
        </div>
      </QualityWorkspace>
    )
  }

  const [data, previousLesson, nextLesson] = await Promise.all([
    readPost(slug),
    previous && readPostMetadata(previous),
    next && readPostMetadata(next),
  ])

  return (
    <>
      <nav className={styles.lessonNav} aria-label="Course location">
        <a href={coursePath}>Bioinformatics Course</a>
        <a href={`${coursePath}#${id}`}>{title}</a>
      </nav>
      <PublishedArticle slug={slug} data={data}>
        <nav className={styles.lessonNav} aria-label="Lessons">
          {previousLesson && <a href={courseLessonPath(previous)}>Previous · {previousLesson.title}</a>}
          {nextLesson && <a href={courseLessonPath(next)}>Next · {nextLesson.title}</a>}
          <a href={`${coursePath}#${id}`}>All lessons in this section</a>
        </nav>
      </PublishedArticle>
    </>
  )
}
