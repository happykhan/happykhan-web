import { pageMetadata } from '@/lib/page-metadata.mjs'
import { Suspense } from 'react'
import { readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { getPublications } from '@/lib/publications.mjs'
import PublicationsClient from '@/components/PublicationsClient'

export const metadata = pageMetadata({
  title: 'Publications',
  description: 'Research publications by Nabil-Fareed Alikhan in microbial genomics, bioinformatics and public health.',
  path: '/publications',
})

export default async function PublicationsPage() {
  const [records, files] = await Promise.all([
    getPublications(),
    readdir(join(process.cwd(), 'public', 'papers')),
  ])
  const pdfs = new Map()
  for (const file of files) {
    const match = file.match(/-\d{4}-(10\..+)\.pdf$/i)
    if (match) pdfs.set(match[1].toLowerCase(), `/papers/${encodeURIComponent(file)}`)
  }
  const publications = records.map((record) => ({
    ...record,
    pdfHref: pdfs.get(record.entryTags?.doi?.trim().replaceAll('/', '_').toLowerCase()),
  }))
  
  // Sort by year descending (most recent first)
  const sorted = publications.sort((a, b) => {
    const yearA = parseInt(a.entryTags?.year || '0')
    const yearB = parseInt(b.entryTags?.year || '0')
    return yearB - yearA
  })
  
  return (
    <Suspense fallback={<div>Loading publications…</div>}>
      <PublicationsClient publications={sorted} />
    </Suspense>
  )
}
