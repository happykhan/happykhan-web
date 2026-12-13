import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
import { test } from 'node:test'

import { courseLessonPath, courseLessonSlugs, legacyLessonFiles, qualityControlAnswers, trainingOnlyLessonSlugs, trainingUrl } from '../lib/bioinformatics-course.mjs'
import { listBlogPosts, listPosts, readPost } from '../lib/content.mjs'
import nextConfig from '../next.config.mjs'

test('training-only lessons are unlisted and all lesson URLs still work', async () => {
  const [allPosts, blogPosts, redirects] = await Promise.all([
    listPosts(),
    listBlogPosts(),
    nextConfig.redirects(),
  ])
  const postSlugs = new Set(allPosts.map(({ slug }) => slug))
  const blogSlugs = new Set(blogPosts.map(({ slug }) => slug))
  const redirectsBySource = new Map(redirects.map((redirect) => [redirect.source, redirect]))

  assert.equal(new Set(courseLessonSlugs).size, courseLessonSlugs.length)
  const trainingOnly = new Set(trainingOnlyLessonSlugs)
  assert.equal(trainingOnly.size, 15)
  assert.deepEqual(blogSlugs, new Set([...postSlugs].filter((slug) => !trainingOnly.has(slug))))
  assert(blogSlugs.has('minimum-qc-bacterial-genome-assemblies'))
  assert(blogSlugs.has('making-a-map-in-r'))

  for (const slug of courseLessonSlugs) {
    assert(postSlugs.has(slug), `Missing lesson source: ${slug}`)
    assert(!redirectsBySource.has(`/posts/${slug}`), `Original post URL redirects: ${slug}`)
    const courseRedirect = redirectsBySource.get(courseLessonPath(slug))
    assert.equal(courseRedirect?.destination, trainingUrl(courseLessonPath(slug)))
    assert.equal(courseRedirect?.permanent, true)
  }
})

test('each legacy course download redirects to a real public file', async () => {
  const redirects = await nextConfig.redirects()
  for (const [slug, files] of Object.entries(legacyLessonFiles)) {
    for (const file of files) {
      const redirect = redirects.find(({ source }) => source === `/posts/files/${file}`)
      assert.equal(redirect?.destination, `/posts/${slug}/files/${file}`)
      assert.equal(redirect?.permanent, true)
      await access(new URL(`../public${redirect.destination}`, import.meta.url))
    }
  }
})

test('each legacy answer URL has a direct permanent redirect', async () => {
  const redirects = await nextConfig.redirects()
  for (const slug of Object.keys(qualityControlAnswers)) {
    const source = `/exercise-answers/${slug}`
    const redirect = redirects.find((route) => route.source === source)
    assert.equal(redirect?.destination, trainingUrl(source))
    assert.equal(redirect?.permanent, true)
  }
})

test('the short-read practical outline uses the published exercise anchors', async () => {
  const { headings } = await readPost('qc-short-read-practical', { withOutline: true })
  const exerciseHeadings = headings.filter(({ title }) => title.startsWith('Exercise '))

  assert.deepEqual(exerciseHeadings, [
    { id: 'exercise-1-run-fastqc', level: 3, title: 'Exercise 1: Run FASTQC' },
    { id: 'exercise-2-trim-and-filter', level: 3, title: 'Exercise 2: Trim and filter' },
  ])
  assert.equal(new Set(headings.map(({ id }) => id)).size, headings.length)
})
