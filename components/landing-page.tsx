import { JsonLd } from '@/components/json-ld'
import { Faq } from '@/components/sections/faq'
import { FinalCta } from '@/components/sections/final-cta'
import { Hero } from '@/components/sections/hero'
import { Method } from '@/components/sections/method'
import { Partners } from '@/components/sections/partners'
import { Projects } from '@/components/sections/projects'
import { Services } from '@/components/sections/services'
import { Testimonials } from '@/components/sections/testimonials'
import type { Lang, SiteContent } from '@/lib/content/types'

export function LandingPage({ content, lang }: { content: SiteContent; lang: Lang }) {
  return (
    <>
      <Hero content={content} />
      <Projects content={content} />
      <Services content={content} />
      <Method content={content} />
      <Testimonials content={content} />
      <Partners content={content} />
      <Faq content={content} />
      <FinalCta content={content} />
      <JsonLd content={content} lang={lang} />
    </>
  )
}
