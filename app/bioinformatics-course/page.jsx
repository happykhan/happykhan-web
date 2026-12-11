import Image from 'next/image'
import { sitePageClassName } from '../SiteHeader'
import siteStyles from '../home.module.css'
import { courseLessonPath, coursePath, courseSections, qualityControl } from '@/lib/bioinformatics-course.mjs'
import { listPosts } from '@/lib/content.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import CourseCatalogue from './CourseCatalogue'
import { TrainingHeader } from './QualityControl'
import QualityPreview from './QualityPreview'
import styles from './course.module.css'
import qualityStyles from './quality-control.module.css'

const moduleCards = {
  computing: {
    name: 'Linux and file compression',
    description: 'Archive and compress research files at the command line.',
    transcript: '$ tar -cvf archive.tar files/\n$ tar -tvf archive.tar',
  },
  workflows: {
    name: 'Sequencing file formats',
    description: 'Understand how sequences and quality scores are stored.',
    transcript: 'FASTA\nFASTQ\nSAM / BAM\nVCF',
  },
  quality: {
    name: qualityControl.name,
    description: 'Assess sequencing reads and genome assemblies for quality.',
    image: qualityControl.image,
    alt: 'Per-base quality plot from the short-read practical',
  },
  interpretation: {
    name: 'Mapping and visualisation',
    description: 'Make maps in R and understand how projections affect what people see.',
    image: '/posts/making-a-map-in-r/sc2map.png',
    alt: 'Map from the course on making maps in R',
  },
}

export const metadata = pageMetadata({
  title: 'Bioinformatics Course',
  description: 'Self-paced lessons and practical exercises in computing, sequencing data, quality control and visualisation for microbial genomics.',
  path: coursePath,
})

function ModuleCard({ id, name, title, description, image, alt, transcript, lessons }) {
  return (
    <article className={styles.moduleCard} aria-labelledby={`${id}-title`}>
      <div className={styles.thumbnail} data-topic={id}>
        {image
          ? <Image src={image} alt={alt} fill sizes="(max-width: 500px) 100vw, (max-width: 1000px) 50vw, 25vw" />
          : <pre aria-hidden="true">{transcript}</pre>}
      </div>
      <div className={styles.moduleCardBody}>
        <h2 id={`${id}-title`}>{name}</h2>
        <p className={styles.lessonCount}>{lessons.length} lessons</p>
        <p className={styles.cardDescription}>{description}</p>

        {id === qualityControl.id ? (
          <div className={styles.cardActions}>
            <a className={styles.openModule} href={qualityControl.path}>Open module <span aria-hidden="true">→</span></a>
            <QualityPreview>
              <div className={qualityStyles.cover}>
                <Image src={qualityControl.image} width={1005} height={600} alt="Per-base quality plot from the short-read practical" />
              </div>
              <div className={qualityStyles.previewContent}>
                <h2 id="quality-preview-title">{qualityControl.name}</h2>
                <p>{qualityControl.description}</p>
                <h3>What you’ll do</h3>
                <ul>
                  <li>Recognise when sequencing and assembly results need a closer look.</li>
                  <li>Work through short-read quality control and genome assembly exercises.</li>
                </ul>
                <div className={qualityStyles.actions}>
                  <a className={qualityStyles.action} href={courseLessonPath(lessons[0].slug)}>Start the first lesson</a>
                  <a href={qualityControl.path}>View all {lessons.length} lessons</a>
                </div>
              </div>
            </QualityPreview>
          </div>
        ) : (
          <details className={styles.cardLessons}>
            <summary>View lessons <span className={styles.visuallyHidden}>in {name}</span></summary>
            <p>{title}</p>
            <ol>
              {lessons.map(({ slug, title: lessonTitle }) => (
                <li key={slug}><a href={courseLessonPath(slug)}>{lessonTitle}</a></li>
              ))}
            </ol>
          </details>
        )}
      </div>
    </article>
  )
}

export default async function BioinformaticsCoursePage() {
  const titles = new Map((await listPosts()).map(({ slug, title }) => [slug, title]))
  const modules = courseSections.map(({ id, title, lessons }) => {
    const card = moduleCards[id]
    const lessonList = lessons.map((slug) => ({ slug, title: titles.get(slug) }))
    return {
      id,
      name: card.name,
      searchable: [card.name, card.description, title, ...lessonList.map((lesson) => lesson.title)].join(' '),
      card: <ModuleCard {...card} id={id} title={title} lessons={lessonList} />,
    }
  })

  return (
    <div className={`${sitePageClassName} ${qualityStyles.catalogue}`}>
      <a className={siteStyles.skip} href="#course">Skip to course</a>
      <TrainingHeader />
      <section className={styles.overview} id="course" tabIndex={-1}>
        <nav className={styles.courseTrail} aria-label="Course location">
          <a href="/teaching">Teaching</a><span aria-hidden="true">/</span><span>Course catalogue</span>
        </nav>
        <h1>Bioinformatics Course</h1>
        <p className={styles.courseIntro}>Self-paced lessons and practicals in microbial bioinformatics.</p>
        <CourseCatalogue modules={modules} />
        <p className={styles.licence}>Unless otherwise stated, these materials are available under a <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0 licence</a>.</p>
      </section>
    </div>
  )
}
