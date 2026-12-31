import type { Lang, SiteContent } from '@/lib/content/types'
import { LEGAL_NAME, SITE_URL, SOCIAL } from '@/lib/site'

const LANG_TAGS: Record<Lang, string> = { en: 'en-US', es: 'es-US' }
const PATHS: Record<Lang, string> = { en: '/', es: '/es' }

export function buildJsonLd(content: SiteContent, lang: Lang) {
  const home = `${SITE_URL}${PATHS[lang]}`
  const organizationId = `${SITE_URL}/#organization`
  const areaServed = { '@type': 'Country', name: 'United States' }

  const organization = {
    '@type': 'Organization',
    '@id': organizationId,
    name: 'Francesc',
    legalName: LEGAL_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/francesc-mark.png`,
    description: content.meta.description,
    areaServed,
    sameAs: [SOCIAL.x, SOCIAL.linkedin],
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: home,
    name: 'Francesc',
    inLanguage: LANG_TAGS[lang],
    publisher: { '@id': organizationId },
  }

  const services = content.services.items.map((service) => ({
    '@type': 'Service',
    '@id': `${home}#service-${service.id}`,
    name: service.name,
    serviceType: service.name,
    description: `${service.whoFor} ${service.scope}`,
    provider: { '@id': organizationId },
    areaServed,
    url: `${home}#services`,
  }))

  const projects = {
    '@type': 'ItemList',
    '@id': `${home}#projects`,
    name: content.projects.title,
    itemListElement: content.projects.items.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item:
        project.status === 'live'
          ? {
              '@type': 'SoftwareApplication',
              name: project.name,
              description: project.problem,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              url: project.href,
              publisher: { '@id': organizationId },
            }
          : {
              // Coming-soon projects are not marked as available software.
              '@type': 'CreativeWork',
              name: project.name,
              description: project.problem,
              genre: project.sector,
              creativeWorkStatus: 'ComingSoon',
            },
    })),
  }

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${home}#faq`,
    inLanguage: LANG_TAGS[lang],
    mainEntity: content.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, ...services, projects, faqPage],
  }
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
