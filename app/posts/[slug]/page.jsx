import ArticleTable from '@/components/ArticleTable'
import PublishedArticle from '@/components/PublishedArticle'
import { listBlogPosts, listPosts, readPost, readPostMetadata } from '@/lib/content.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import { siteMetadata } from '@/siteMetadata'
import styles from '../posts.module.css'

export const dynamicParams = false

export async function generateStaticParams() {
  return (await listPosts()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { title, description, banner } = await readPostMetadata(slug)
  return pageMetadata({ title, description, path: `/posts/${slug}`, image: banner, type: 'article' })
}

async function MapsSeriesNavigation({ slug, series }) {
  const parts = (await listBlogPosts())
    .filter(post => post.module?.slug === series.slug)
    .sort((a, b) => a.module.order - b.module.order)
  const index = parts.findIndex(post => post.slug === slug)
  const previous = parts[index - 1]
  const next = parts[index + 1]

  return (
    <nav className={styles.series} aria-label={`${series.name} series`}>
      <p><strong>{series.name}</strong> · Part {index + 1} of {parts.length}</p>
      <div className={styles.seriesLinks}>
        {previous && <a href={`/posts/${previous.slug}`} rel="prev">Previous · {previous.title}</a>}
        {next && <a href={`/posts/${next.slug}`} rel="next">Next · {next.title}</a>}
      </div>
    </nav>
  )
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const data = await readPost(slug, { components: { ArticleTable } })
  const { frontmatter } = data
  const url = `${siteMetadata.url}/posts/${slug}`
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: frontmatter.title || slug,
    description: frontmatter.description || frontmatter.excerpt,
    url,
    mainEntityOfPage: url,
    datePublished: frontmatter.date,
    dateModified: frontmatter.updated || frontmatter.date,
    author: { '@type': 'Person', name: siteMetadata.author, url: siteMetadata.url },
    image: new URL(frontmatter.bannerImage || siteMetadata.image, `${url}/`).href,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <PublishedArticle slug={slug} data={data} className={styles.post}>
        {frontmatter.module?.slug === 'maps-in-r' && (
          <MapsSeriesNavigation slug={slug} series={frontmatter.module} />
        )}
      </PublishedArticle>
    </>
  )
}
