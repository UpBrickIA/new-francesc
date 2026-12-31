import type { Metadata } from 'next'
import type { Lang, SiteContent } from '@/lib/content/types'
import { SITE_URL } from '@/lib/site'

const PATHS: Record<Lang, string> = { en: '/', es: '/es' }

export function buildMetadata(content: SiteContent, lang: Lang): Metadata {
  const canonical = `${SITE_URL}${PATHS[lang]}`

  return {
    metadataBase: new URL(SITE_URL),
    title: content.meta.title,
    description: content.meta.description,
    alternates: {
      canonical,
      languages: {
        'en-US': `${SITE_URL}/`,
        'es-US': `${SITE_URL}/es`,
        'x-default': `${SITE_URL}/`,
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Francesc',
      url: canonical,
      locale: content.meta.ogLocale,
      alternateLocale: [content.meta.altLocale],
      title: content.meta.title,
      description: content.meta.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: content.meta.title,
      description: content.meta.description,
    },
    icons: {
      icon: [{ url: '/icon.png', type: 'image/png', sizes: '96x96' }],
      apple: '/apple-icon.png',
    },
    robots: { index: true, follow: true },
  }
}
