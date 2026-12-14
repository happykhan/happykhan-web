import { citationMetrics } from '@/lib/citation-metrics.mjs'

export default function CitationMetrics() {
  return (
    <>
      {citationMetrics.citations.toLocaleString('en-GB')} citations and an h-index of {citationMetrics.hIndex}
      {' '}(Google Scholar, {citationMetrics.citationsVerified})
    </>
  )
}
