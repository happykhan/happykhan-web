import { siteMetadata } from '../siteMetadata.mjs'

export const feedAlternates = {
  'application/atom+xml': '/feed.atom',
  'application/rss+xml': '/rss.xml',
}

export function pageMetadata({ title, description, path, image = siteMetadata.image, type = 'website' }) {
  const url = new URL(path, siteMetadata.url).href
  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: feedAlternates,
    },
    openGraph: {
      title,
      description,
      url,
      type,
      locale: 'en_GB',
      siteName: 'Happykhan',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      site: siteMetadata.twitterUsername,
      title,
      description,
      images: [image],
    },
  }
}
