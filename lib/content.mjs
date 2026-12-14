
import fs from 'node:fs/promises'
import path from 'node:path'
import yaml from 'js-yaml'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkDirective from 'remark-directive'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import { compileMDX } from 'next-mdx-remote/rsc'
import rehypePrism from 'rehype-prism-plus'
import rehypeSlug from 'rehype-slug'
import { SKIP, visit } from 'unist-util-visit'
import { siteMetadata } from '../siteMetadata.mjs'
import { trainingOnlyLessonSlugs } from './bioinformatics-course.mjs'
import { citationMetrics } from './citation-metrics.mjs'

// Load and parse the conference presentations YAML file
export async function getConferencePresentationsData() {
  const filePath = path.join(process.cwd(), 'content', 'conference_presentations.yaml')
  try {
    const raw = await fs.readFile(filePath, 'utf8')
    const data = yaml.load(raw)
    return data || {}
  } catch (e) {
    return {}
  }
}

// Load and parse the CV YAML file
export async function getCVYamlData() {
  const filePath = path.join(process.cwd(), 'content', 'cv.yaml')
  const raw = await fs.readFile(filePath, 'utf8')
  const data = yaml.load(raw)
  // If wrapped in 'cv' key, return that, else return all
  const cv = data.cv || data
  return { ...cv, stats: { ...cv.stats, ...citationMetrics } }
}

// Transform remark directives (:::tip, :::note, etc) into styled divs
function remarkAdmonitions() {
  return (tree, file) => {
    const source = file.toString()
    visit(tree, (node, index, parent) => {
      // Callouts use block syntax. Restore the original text of inline colon notation.
      if (node.type === 'textDirective') {
        const { start, end } = node.position
        parent.children[index] = { type: 'text', value: source.slice(start.offset, end.offset) }
        return SKIP
      }

      if (
        node.type === 'containerDirective' ||
        node.type === 'leafDirective'
      ) {
        const data = node.data || (node.data = {})
        const type = node.name.toLowerCase()
        
        // Handle collapsible details directive
        if (type === 'details' && node.type === 'containerDirective') {
          const title = node.attributes?.title || 'Details'
          
          data.hName = 'details'
          data.hProperties = {
            className: ['admonition-details']
          }
          
          // Add summary element as first child
          node.children.unshift({
            type: 'paragraph',
            data: {
              hName: 'summary',
              hProperties: { className: ['admonition-summary'] }
            },
            children: [
              { type: 'text', value: title }
            ]
          })
        } else {
          // Regular admonitions
          
          // Map directive types to emoji/icons
          const icons = {
            note: '📝',
            tip: '💡',
            warning: '⚠️',
            danger: '🚫',
            info: 'ℹ️',
            thanks: '🙏',
            exercise: '✏️',
            question: '❓'
          }
          
          const icon = icons[type] || '📌'
          const title = node.attributes?.title || node.name
          
          // Special handling for question type
          if (type === 'question' && node.type === 'containerDirective') {
            data.hName = 'div'
            data.hProperties = {
              className: ['exercise-question']
            }
            // Don't add a title for questions, content is the question
          } else {
            data.hName = 'div'
            data.hProperties = {
              className: ['admonition', `admonition-${type}`],
              'data-type': type
            }
            
            // Add title with icon if it's a container
            if (node.type === 'containerDirective') {
              node.children.unshift({
                type: 'paragraph',
                data: {
                  hName: 'div',
                  hProperties: { className: ['admonition-title'] }
                },
                children: [
                  { type: 'text', value: `${icon} ${title}` }
                ]
              })
            }
          }
        }
      }
    })
  }
}

// MDX components to use optimized Next.js Image
// This will be passed from the page component to avoid circular dependencies
export function getMDXComponents(customComponents = {}) {
  return {
    ...customComponents,
  }
}

function rehypeRewriteRelativeUrls(basePath) {
  const baseUrl = new URL(`${basePath}/`, siteMetadata.url)
  return () => (tree) => {
    visit(tree, 'element', (node) => {
      const key = node.tagName === 'img' ? 'src' : node.tagName === 'a' ? 'href' : null
      const target = key && node.properties?.[key]
      if (typeof target !== 'string' || !target || /^[/#?]|^[a-z][a-z\d+.-]*:/i.test(target)) return

      const url = new URL(target, baseUrl)
      node.properties[key] = url.pathname + url.search + url.hash
    })
  }
}

// Root content folders from project root
const CONTENT_ROOT = path.join(process.cwd(), 'content')

export const microbinfieDir = path.join(CONTENT_ROOT, 'microbinfie')
export const postsDir = path.join(CONTENT_ROOT, 'posts')
export const pagesDir = path.join(CONTENT_ROOT, 'pages')

function preprocessSource(src) {
  let out = src
  // Unwrap outer quadruple-fenced blocks that accidentally wrap whole file
  // e.g. starts with ````mdx and ends with ```` on its own line
  if (/^````[a-zA-Z]*\s/.test(out) && /\n````\s*$/.test(out)) {
    out = out.replace(/^````[a-zA-Z]*\s*\n/, '')
    out = out.replace(/\n````\s*$/, '\n')
  }
  // Escape standalone autolinks for MDX while keeping bracketed link destinations intact.
  out = out.replace(/(\]\(\s*)?<(https?:\/\/[^>]+)>/g, (match, destination, url) =>
    destination ? match : `[${url}](<${url}>)`,
  )
  // Downgrade unknown code fence languages to plain fences
  out = out.replace(/^```(?:mail|maths)\b/gm, '```')
  // Sometimes leading numerals before JSX can break parsing; ensure space after list markers
  out = out.replace(/^(\d+)\.(\S)/gm, '$1. $2')
  // Guard against lone numeric lines being treated as jsx by wrapping in paragraph
  out = out.replace(/^(\d+)$/gm, '$1')
  // Ensure code fences have language or are plain triple backticks
  out = out.replace(/^```\s*$/gm, '```')
  return out
}

export async function listMicrobinfie() {
  const entries = await fs.readdir(microbinfieDir)
  const mdxFiles = entries.filter(f => f.endsWith('.mdx'))
  const items = await Promise.all(
    mdxFiles.map(async (file) => {
      const fullPath = path.join(microbinfieDir, file)
      const raw = await fs.readFile(fullPath, 'utf8')
      const { data, content } = matter(raw)
      const slug = file.replace(/\.mdx$/, '')
      
      // Extract first paragraph as excerpt if not in frontmatter
      let excerpt = data.excerpt || null
      if (!excerpt && content) {
        // Remove frontmatter markers and get first paragraph
        const cleaned = content.trim()
        // Find first paragraph (text before first double newline or heading)
        const firstPara = cleaned.split(/\n\n|^#{1,6}\s/)[0]?.trim()
        if (firstPara && firstPara.length > 20 && !firstPara.startsWith('#') && !firstPara.startsWith('<!--')) {
          // Use full paragraph without truncation
          excerpt = firstPara
        }
      }
      
      return {
        slug,
        title: data.title || slug,
        date: data.date || null,
        subtitle: data.subtitle || null,
        tags: data.tags || [],
        guid: data.guid || null,
        excerpt,
      }
    })
  )

  // sort by date desc if present, else by filename desc
  items.sort((a, b) => {
    const da = a.date ? new Date(a.date).getTime() : 0
    const db = b.date ? new Date(b.date).getTime() : 0
    return db - da || b.slug.localeCompare(a.slug)
  })

  return items
}

export async function readMicrobinfie(slug) {
  const fullPath = path.join(microbinfieDir, `${slug}.mdx`)
  const source = preprocessSource(await fs.readFile(fullPath, 'utf8'))
  const { content, frontmatter } = await compileMDX({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkDirective, remarkAdmonitions],
        rehypePlugins: [rehypeSlug, rehypePrism, rehypeRewriteRelativeUrls(`/microbinfie/${slug}`)],
      },
    },
    components: getMDXComponents(),
  })
  return { frontmatter, content }
}

// Posts helpers (folder-per-post with index.mdx)
export async function listPosts() {
  const entries = await fs.readdir(postsDir, { withFileTypes: true })
  const candidates = []
  for (const ent of entries) {
    if (ent.isDirectory()) {
      candidates.push({ slug: ent.name, fullPath: path.join(postsDir, ent.name, 'index.mdx') })
    } else if (ent.isFile() && ent.name.endsWith('.mdx')) {
      const slug = ent.name.replace(/\.mdx$/, '')
      candidates.push({ slug, fullPath: path.join(postsDir, ent.name) })
    }
  }

  const items = []
  for (const c of candidates) {
    try {
      const raw = await fs.readFile(c.fullPath, 'utf8')
      const { data } = matter(raw)
      items.push({
        slug: c.slug,
        title: data.title || c.slug,
        date: data.date || null,
        tags: data.tags || [],
        excerpt: typeof data.excerpt === 'string' ? data.excerpt : null,
        module: data.module || null,
      })
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }

  items.sort((a, b) => {
    const da = a.date ? new Date(a.date).getTime() : 0
    const db = b.date ? new Date(b.date).getTime() : 0
    return db - da || b.slug.localeCompare(a.slug)
  })

  return items
}

const trainingOnlyLessons = new Set(trainingOnlyLessonSlugs)

export async function listBlogPosts() {
  return (await listPosts()).filter(({ slug }) => !trainingOnlyLessons.has(slug))
}

async function readPostSource(slug) {
  try {
    return await fs.readFile(path.join(postsDir, slug, 'index.mdx'), 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    return fs.readFile(path.join(postsDir, `${slug}.mdx`), 'utf8')
  }
}

export async function readPostMetadata(slug) {
  const source = preprocessSource(await readPostSource(slug))
  const { data, content } = matter(source)
  const firstParagraph = content.trim().split(/\n\s*\n/).find((block) => !/^[#`!<]|^\s*:{2,}/.test(block))
  const summary = firstParagraph?.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ')
  return {
    title: data.title || slug,
    description: data.description || data.excerpt || summary?.slice(0, 155) || data.title || slug,
    date: data.date,
    banner: data.bannerImage && new URL(data.bannerImage, `${siteMetadata.url}/posts/${slug}/`).href,
  }
}

export async function readPost(slug, { withOutline = false, components } = {}) {
  const source = preprocessSource(await readPostSource(slug))
  const headings = []
  const collectHeadings = () => (tree) => {
    visit(tree, 'element', (node) => {
      if (!['h2', 'h3'].includes(node.tagName) || !node.properties.id) return
      const parts = []
      visit(node, 'text', (textNode) => {
        parts.push(textNode.value)
      })
      headings.push({ id: node.properties.id, level: Number(node.tagName[1]), title: parts.join('').trim() })
    })
  }
  const outlinePlugins = withOutline ? [collectHeadings] : []
  try {
    const { content, frontmatter } = await compileMDX({
      source,
      options: {
        parseFrontmatter: true,
        mdxOptions: {
          remarkPlugins: [remarkGfm, remarkDirective, remarkAdmonitions],
          rehypePlugins: [rehypeSlug, ...outlinePlugins, rehypePrism, rehypeRewriteRelativeUrls(`/posts/${slug}`)],
        },
      },
      components: getMDXComponents(components),
    })
    return { frontmatter, content, headings }
  } catch (err) {
    // Fallback: plain markdown render to HTML string
    const { data, content } = matter(source)
    headings.length = 0
    const file = await remark()
      .use(remarkGfm)
      .use(remarkRehype)
      .use(withOutline ? [rehypeSlug, collectHeadings] : [])
      .use(rehypeRewriteRelativeUrls(`/posts/${slug}`))
      .use(rehypeStringify)
      .process(content)
    return { frontmatter: data, fallbackHtml: String(file), headings }
  }
}

// Pages helpers
export async function listPages() {
  const items = []
  let entries = []
  try {
    entries = await fs.readdir(pagesDir, { withFileTypes: true })
  } catch {
    return items
  }
  for (const ent of entries) {
    if (ent.isDirectory()) {
      const mdxPath = path.join(pagesDir, ent.name, 'index.mdx')
      try {
        await fs.access(mdxPath)
      } catch { continue }
      try {
        const raw = await fs.readFile(mdxPath, 'utf8')
        const { data } = matter(raw)
        items.push({ slug: ent.name, title: data.title || ent.name, date: data.date || null })
      } catch {/* ignore unreadable */}
    } else if (ent.isFile() && ent.name.endsWith('.mdx')) {
      try {
        const full = path.join(pagesDir, ent.name)
        const raw = await fs.readFile(full, 'utf8')
        const { data } = matter(raw)
        const slug = ent.name.replace(/\.mdx$/, '')
        items.push({ slug, title: data.title || slug, date: data.date || null })
      } catch {/* ignore */}
    }
  }
  // The contact content is rendered within About.
  return items.filter(({ slug }) => slug !== 'contact')
}

export async function readPage(slug, components) {
  let full = path.join(pagesDir, slug, 'index.mdx')
  let isFolder = true
  try {
    await fs.access(full)
  } catch {
    full = path.join(pagesDir, `${slug}.mdx`)
    isFolder = false
  }
  const source = preprocessSource(await fs.readFile(full, 'utf8'))
  const { content, frontmatter } = await compileMDX({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        // For single-file pages, don't add slug to path since assets are in /pages/ not /pages/slug/
        rehypePlugins: [rehypeSlug, rehypePrism, rehypeRewriteRelativeUrls(`/pages`, 'pages', isFolder ? slug : '')],
      },
    },
    components: getMDXComponents(components),
  })
  return { frontmatter, content }
}
