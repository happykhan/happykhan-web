'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import PageHeader from './PageHeader'
import PublicationCard from '@/components/PublicationCard'
import { publicationMatchesSearch } from '@/lib/bibtex-text.mjs'
import styles from './Publications.module.css'

function PublicationSearchQuery({ onChange }) {
  const search = useSearchParams().get('search') ?? ''

  useEffect(() => {
    onChange(search)
  }, [onChange, search])

  return null
}

export default function PublicationsClient({ publications }) {
  const [filterText, setFilterText] = useState(null)
  const filtered = publications.filter(record => publicationMatchesSearch(record, filterText ?? ''))
  const publicationsByYear = new Map()
  for (const record of filtered) {
    const year = record.entryTags.year || 'Undated'
    if (!publicationsByYear.has(year)) publicationsByYear.set(year, [])
    publicationsByYear.get(year).push(record)
  }

  return (
    <div className={styles.publications}>
      <Suspense fallback={null}>
        <PublicationSearchQuery onChange={setFilterText} />
      </Suspense>
      <PageHeader title="Publications">
        <p>
          Full publication record on{' '}
          <a href="https://scholar.google.com/citations?user=BpzrleYAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">
            Google Scholar <span aria-hidden="true">↗</span>
          </a>.
        </p>
      </PageHeader>

      <div className={styles.tools}>
        <div className={styles.field}>
          <label htmlFor="publication-search">Search publications</label>
          <div className={styles.search}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="10.8" cy="10.8" r="5.8" />
              <path d="m15 15 4 4" />
            </svg>
            <input
              id="publication-search"
              type="search"
              placeholder="Title, author, journal or year"
              value={filterText ?? ''}
              disabled={filterText === null}
              onChange={event => setFilterText(event.target.value)}
            />
          </div>
        </div>
        <span className={styles.count} role="status">
          {filtered.length === publications.length
            ? `${publications.length} publications`
            : `${filtered.length} of ${publications.length} publications`}
        </span>
      </div>

      <noscript><p>Use your browser’s Find command to search this list.</p></noscript>
      {filtered.length === 0 && <p className={styles.empty}>No publications match that search.</p>}
      {[...publicationsByYear].map(([year, records]) => (
        <section className={styles.year} key={year} aria-labelledby={`publications-${year}`}>
          <h2 id={`publications-${year}`}>{year}</h2>
          <div>
            {records.map(record => (
              <PublicationCard key={record.citationKey} {...record.entryTags} pdfHref={record.pdfHref} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
