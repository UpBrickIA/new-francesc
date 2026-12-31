import type { Lang, SiteContent } from '@/lib/content/types'
import { buildJsonLd, serializeJsonLd } from '@/lib/schema'

export function JsonLd({ content, lang }: { content: SiteContent; lang: Lang }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildJsonLd(content, lang)) }}
    />
  )
}
