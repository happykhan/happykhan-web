import PublishedArticle from '@/components/PublishedArticle'
import { listBlogPosts, readPost, readPostMetadata } from '@/lib/content.mjs'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import { siteMetadata } from '@/siteMetadata'

export const dynamicParams = false

export async function generateStaticParams() {
  return (await listBlogPosts()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { title, description, banner } = await readPostMetadata(slug)
  return pageMetadata({ title, description, path: `/posts/${slug}`, image: banner, type: 'article' })
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const data = await readPost(slug)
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
      <PublishedArticle slug={slug} data={data} />
    </>
  )
}
