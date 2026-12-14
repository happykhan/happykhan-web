import PageHeader from '@/components/PageHeader'
import { listBlogPosts } from '@/lib/content.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import styles from './posts.module.css'

export const metadata = pageMetadata({
  title: 'Blog',
  description: 'Posts by Nabil-Fareed Alikhan about microbial genomics, bioinformatics, software and research.',
  path: '/posts',
})

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export default async function BlogPage() {
  const posts = await listBlogPosts()

  return (
    <section className={styles.blog} aria-labelledby="blog-title">
      <PageHeader title="Blog" id="blog-title">
        <p>Microbial genomics, bioinformatics and working in research.</p>
        <a href="/rss.xml">Subscribe via RSS</a>
      </PageHeader>

      <ul className={styles.posts}>
        {posts.map(({ slug, title, date, excerpt }) => (
          <li key={slug}>
            <h2><a href={`/posts/${slug}`}>{title}</a></h2>
            {date && <time dateTime={new Date(date).toISOString()}>{dateFormat.format(new Date(date))}</time>}
            {excerpt && <p>{excerpt}</p>}
          </li>
        ))}
      </ul>
      <section className={styles.licence} aria-labelledby="license-heading">
        <h2 id="license-heading">Licence</h2>
        <p className="prose-paragraph">Unless otherwise stated, you can share and adapt these posts, including commercially, under the <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0 licence</a>. Give credit, link to the licence, indicate changes and share adaptations under the same licence.</p>
      </section>
    </section>
  )
}
