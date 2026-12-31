export type Lang = 'en' | 'es'

export type NavItem = { id: string; label: string }

export type ProjectStatus = 'live' | 'soon'

export type Project = {
  id: string
  name: string
  sector: string
  status: ProjectStatus
  problem: string
  logo: string
  logoWidth: number
  logoHeight: number
  href?: string
  linkLabel?: string
}

export type Service = {
  id: string
  name: string
  whoFor: string
  problem: string
  scope: string
  deliverables: string[]
  engagements?: string
  cta: string
}

export type Testimonial = { quote: string; author: string; role: string }

export type MethodStep = { title: string; description: string }

export type FaqItem = { question: string; answer: string }

export type LinkItem = { label: string; href: string }

export type SiteContent = {
  meta: {
    title: string
    description: string
    ogLocale: string
    altLocale: string
    ogImage: string
    ogImageAlt: string
  }
  header: {
    homeLabel: string
    skipToContent: string
    navLabel: string
    sectionsLabel: string
    nav: NavItem[]
    contactCta: string
    langSwitch: { label: string; href: string; ariaLabel: string; lang: string }
  }
  hero: {
    badge: { text: string; href: string; ariaLabel: string }
    titleLead: string
    titleAccent: string
    lead: string
    primaryCta: string
    telegramCta: string
    telegramAria: string
    focus: string[]
  }
  projects: {
    eyebrow: string
    title: string
    lead: string
    statusLive: string
    statusSoon: string
    soonNote: string
    footnote: string
    items: Project[]
  }
  services: {
    eyebrow: string
    title: string
    lead: string
    labels: {
      whoFor: string
      problem: string
      scope: string
      deliverables: string
      engagements: string
    }
    items: Service[]
  }
  method: {
    eyebrow: string
    title: string
    lead: string
    deliverablesTitle: string
    deliverables: string[]
    steps: MethodStep[]
  }
  testimonials: {
    eyebrow: string
    title: string
    lead: string
    items: Testimonial[]
  }
  partners: {
    eyebrow: string
    title: string
    lead: string
    cta: string
  }
  faq: {
    eyebrow: string
    title: string
    lead: string
    items: FaqItem[]
  }
  finalCta: {
    eyebrow: string
    titleLead: string
    titleAccent: string
    lead: string
    telegramCta: string
    emailAria: string
    note: string
  }
  footer: {
    tagline: string
    legalTitle: string
    socialTitle: string
    legal: LinkItem[]
    social: LinkItem[]
    rights: string
  }
  contact: {
    copyEmail: string
    emailCopied: string
  }
  cookieBanner: {
    message: string
    accept: string
    reject: string
    policyLabel: string
    settings: string
  }
}
