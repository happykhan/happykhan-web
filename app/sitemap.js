import { listBlogPosts, listMicrobinfie, listPages } from '../lib/content.mjs'
import { siteMetadata } from '../siteMetadata.mjs'

const staticRoutes = [
  '/', '/about', '/cv', '/science', '/software', '/teaching',
  '/publications', '/microbinfie', '/posts', '/pages',
]

export default async function sitemap() {
  const [posts, episodes, pages] = await Promise.all([listBlogPosts(), listMicrobinfie(), listPages()])
  const routes = new Set([
    ...staticRoutes,
    ...posts.map(({ slug }) => `/posts/${slug}`),
    ...episodes.map(({ slug }) => `/microbinfie/${slug}`),
    ...pages.map(({ slug }) => `/pages/${slug}`),
  ])

  return [...routes].sort().map((route) => ({ url: new URL(route, siteMetadata.url).href }))
}
