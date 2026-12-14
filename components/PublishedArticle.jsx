import PreviewImage from './PreviewImage'
import CodeBlockWrapper from './CodeBlockWrapper'
import styles from './PublishedArticle.module.css'

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export default function PublishedArticle({ slug, data, outline, children, className = '' }) {
  const { frontmatter, content, fallbackHtml } = data
  const title = frontmatter.title || slug
  const date = frontmatter.date && new Date(frontmatter.date)
  const banner = frontmatter.bannerImage?.replace(/^\.\//, `/posts/${slug}/`)

  return (
    <article className={[styles.article, className].filter(Boolean).join(' ')}>
      <h1>{title}</h1>
      {date && (
        <p className={styles.date}><time dateTime={date.toISOString()}>{dateFormat.format(date)}</time></p>
      )}
      {banner && (
        <figure className={styles.banner}>
          <PreviewImage src={banner} alt={frontmatter.bannerAlt || ''} fill sizes="(max-width: 800px) 100vw, 800px" />
        </figure>
      )}
      {outline}
      <CodeBlockWrapper>
        {content ?? <div data-article-fallback dangerouslySetInnerHTML={{ __html: fallbackHtml }} />}
      </CodeBlockWrapper>
      {children}
    </article>
  )
}
