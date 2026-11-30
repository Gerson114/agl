import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Não bloquear /_next/: o Google precisa dos JS/CSS para renderizar as páginas.
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://chonnostech.com/sitemap.xml',
  }
}
