import { siteMetadata } from '../siteMetadata.mjs'

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${siteMetadata.url}/sitemap.xml`,
  }
}
