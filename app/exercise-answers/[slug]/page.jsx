import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import rehypeSlug from 'rehype-slug'
import { notFound } from 'next/navigation'
import PublishedArticle from '@/components/PublishedArticle'
import { courseLessonPath, qualityControl, qualityControlAnswers } from '@/lib/bioinformatics-course.mjs'
import { ActivityLabel, loadQualityLessons, QualityWorkspace } from '@/app/bioinformatics-course/QualityControl'
import styles from '@/app/bioinformatics-course/quality-control.module.css'

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(qualityControlAnswers).map((slug) => ({ slug }))
}

export default async function ExerciseAnswerPage({ params }) {
  const { slug } = await params
  if (!Object.hasOwn(qualityControlAnswers, slug)) notFound()

  const lesson = qualityControlAnswers[slug]
  const source = path.join(process.cwd(), 'public/posts/bioinformatics-handbook-main/docs/exercise-answers', `${slug}.md`)
  const [raw, outline] = await Promise.all([fs.readFile(source, 'utf8'), loadQualityLessons()])
  const { data: frontmatter, content } = matter(raw)
  const rendered = await remark().use(remarkGfm).use(remarkRehype).use(rehypeSlug).use(rehypeStringify).process(content)

  return (
    <QualityWorkspace lessons={outline} currentSlug={lesson}>
      <div className={styles.lesson}>
        <div className={styles.lessonMeta}><ActivityLabel type="Reference" /><span>Exercise answers</span></div>
        <PublishedArticle slug={slug} data={{ frontmatter, fallbackHtml: String(rendered) }}>
          <nav className={styles.lessonLinks} aria-label="Exercise navigation">
            <a href={courseLessonPath(lesson)}>← Return to the practical</a>
            <a href={qualityControl.path}>Module overview</a>
          </nav>
        </PublishedArticle>
      </div>
    </QualityWorkspace>
  )
}
