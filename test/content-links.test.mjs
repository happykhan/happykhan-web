import assert from 'node:assert/strict'
import { test } from 'node:test'
import { renderToStaticMarkup } from 'react-dom/server'

import { readPost } from '../lib/content.mjs'

test('renders standalone autolinks and angle-bracket link destinations as external links', async () => {
  const examples = [
    ['shortest-passwordless-ssh-tutorial', 'http://arbib.it/tag/shortest-passwordless-ssh-tutorial/'],
    ['the-process-of-transforming-data', 'https://en.wikipedia.org/wiki/Abstraction_(computer_science)'],
    ['rmlst-in-acinetobacter', 'https://www.repository.cam.ac.uk/items/69d6157f-6230-4551-90c8-280e2da82172'],
  ]

  for (const [slug, url] of examples) {
    const { content, fallbackHtml } = await readPost(slug)
    const html = content ? renderToStaticMarkup(content) : fallbackHtml
    assert(html.includes(`href="${url}"`), `Missing link to ${url} in ${slug}`)
  }
})

test('preserves inline colon notation and still renders block callouts', async () => {
  const { content: serovars } = await readPost('binfie-guide-serovar')
  const { content: maps } = await readPost('advanced-map-making-in-r')
  const { content: practical } = await readPost('qc-short-read-practical')

  const serovarHtml = renderToStaticMarkup(serovars)
  assert(serovarHtml.includes('O157:H7'))
  assert(serovarHtml.includes('Serogroup O:7'))
  assert(renderToStaticMarkup(maps).includes('EPSG:3857'))
  assert(renderToStaticMarkup(practical).includes('class="admonition admonition-tip"'))
})
