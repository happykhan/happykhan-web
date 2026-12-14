import { pageMetadata } from '@/lib/page-metadata.mjs'
import { listMicrobinfie, readMicrobinfie } from "@/lib/content.mjs"
import CodeBlockWrapper from '@/components/CodeBlockWrapper'
import SoundCloudPlayer, { getSoundCloudTrackId } from '@/components/SoundCloudPlayer'
import GuestCard from '@/components/GuestCard'
import { SoundCloudIcon, ApplePodcastsIcon, SpotifyIcon, RSSIcon, DownloadIcon } from '@/components/PodcastPlatformIcons'

export async function generateStaticParams() {
  const items = await listMicrobinfie()
  return items.map(i => ({ slug: i.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const { frontmatter } = await readMicrobinfie(slug)
  return pageMetadata({
    title: frontmatter.title || slug,
    description: frontmatter.description || frontmatter.excerpt || 'An episode of the MicroBinfie podcast.',
    path: `/microbinfie/${slug}`,
  })
}

export default async function MicrobinfiePostPage({ params }) {
  const { slug } = await params
  const { frontmatter, content } = await readMicrobinfie(slug)
  
  const trackId = getSoundCloudTrackId(frontmatter.guid)

  return (
    <article>
      <h1>{frontmatter.title || slug}</h1>
      
      {/* Episode Info Box */}
      <div style={{
        backgroundColor: 'var(--color-bg-secondary)',
        border: '1px solid var(--color-border)',
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '2rem',
      }}>
        {/* Date and Duration */}
        <div style={{ 
          display: 'flex', 
          gap: '1.5rem', 
          flexWrap: 'wrap',
          marginBottom: '1rem',
          fontSize: '0.95rem',
          color: 'var(--color-text-secondary)',
        }}>
          {frontmatter.date && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>📅</span>
              <span>{new Date(frontmatter.date).toLocaleDateString('en-GB', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
          )}
          {frontmatter.duration && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>⏱️</span>
              <span>{frontmatter.duration}</span>
            </div>
          )}
          {frontmatter.author && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>🎙️</span>
              <span>{frontmatter.author}</span>
            </div>
          )}
        </div>

        {/* SoundCloud Player */}
        {trackId && (
          <div style={{ marginBottom: '1.5rem' }}>
            <SoundCloudPlayer trackId={trackId} title={frontmatter.title || slug} />
          </div>
        )}

        {/* Guests Section */}
        {frontmatter.guests && frontmatter.guests.length > 0 && (
          <div style={{
            paddingTop: '1rem',
            borderTop: '1px solid var(--color-border)',
          }}>
            <h3 style={{ 
              fontSize: '1rem', 
              fontWeight: '600',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <span>👥</span>
              <span>Guest{frontmatter.guests.length > 1 ? 's' : ''}</span>
            </h3>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '0.75rem' 
            }}>
              {frontmatter.guests.map((guest, index) => (
                <GuestCard key={index} guest={guest} />
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        <div style={{
          paddingTop: '1rem',
          borderTop: '1px solid var(--color-border)',
          marginTop: '1rem',
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
        }}>
          {frontmatter.link && (
            <a
              href={frontmatter.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: '6px',
                color: 'var(--color-link)',
                textDecoration: 'none',
                fontSize: '0.9rem',
              }}
            >
              <SoundCloudIcon size={20} />
              <span>Listen on SoundCloud</span>
            </a>
          )}
          {frontmatter.audioUrl && (
            <a
              href={frontmatter.audioUrl}
              download
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: '6px',
                color: 'var(--color-link)',
                textDecoration: 'none',
                fontSize: '0.9rem',
              }}
            >
              <DownloadIcon size={20} />
              <span>Download MP3</span>
            </a>
          )}
          {frontmatter.transcript && (
            <a
              href={frontmatter.transcript}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: '6px',
                color: 'var(--color-link)',
                textDecoration: 'none',
                fontSize: '0.9rem',
              }}
            >
              <span role="img" aria-label="Transcript">📝</span>
              <span>View Transcript</span>
            </a>
          )}
        </div>
      </div>

      {/* Episode Content */}
      <CodeBlockWrapper>
        {content}
      </CodeBlockWrapper>
    </article>
  )
}
