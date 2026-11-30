import type { MetadataRoute } from 'next'

const baseUrl = 'https://chonnostech.com'

// Data da última alteração relevante do conteúdo do site.
// Atualize quando mudar textos/páginas: o Google usa lastmod para decidir quando rastrear de novo.
const ultimaAtualizacao = new Date('2026-11-29')

const rotas: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/sistema', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/trafego-pago', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/automacoes', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/solucoes', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/como-funciona', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/sobre', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/contato', priority: 0.6, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return rotas.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: ultimaAtualizacao,
    changeFrequency,
    priority,
    images: path === '/' ? [`${baseUrl}/og-image.jpg`] : undefined,
  }))
}
