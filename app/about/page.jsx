import PageHeader from '@/components/PageHeader'
import { pageMetadata } from '@/lib/page-metadata.mjs'
import { readPage } from '@/lib/content.mjs'
import CitationMetrics from '@/components/CitationMetrics'
import PreviewImage from '@/components/PreviewImage'

export const metadata = pageMetadata({
  title: 'About',
  description: 'About Nabil-Fareed Alikhan, microbial genomicist and bioinformatician at the University of Oxford.',
  path: '/about',
})

export default async function AboutPage() {
  const { frontmatter, content } = await readPage('about', {
    CitationMetrics,
    img: props => <PreviewImage {...props} sizes="(max-width: 768px) 100vw, 720px" />,
  })
  const contact = await readPage('contact')

  return (
    <>
      <PageHeader title={frontmatter.title} />
      <div className="about-container">
        <article>
          {content}
        </article>

        <aside
          id="contact"
          aria-labelledby="about-contact-title"
          className="contact-box"
          style={{
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
            padding: '1.5rem',
            backgroundColor: 'var(--color-bg-secondary)',
            position: 'sticky',
            top: '2rem'
          }}
        >
          <h3 id="about-contact-title" style={{ marginTop: 0, fontSize: '1.1rem' }}>{contact.frontmatter.title || 'Contact'}</h3>
          <div style={{ fontSize: '0.95rem' }}>
            {contact.content}
          </div>
        </aside>
      </div>
    </>
  )
}
