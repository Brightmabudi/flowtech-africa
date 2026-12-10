import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/dashboard', '/portal', '/login', '/api'] },
    ],
    sitemap: `${(process.env.SITE_URL ?? 'https://flowtech.africa').replace(/\/+$/, '')}/sitemap.xml`,
  }
}
