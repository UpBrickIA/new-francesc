import { CONTACT_EMAIL, LEGAL, PROJECT_LINK_REIC, SOCIAL } from '@/lib/site'
import type { SiteContent } from './types'

export const en: SiteContent = {
  meta: {
    title: 'Francesc | Applied AI Projects & Consulting',
    description:
      'A showcase of applied AI projects, plus AI product consulting, MLOps and real estate advisory. Message us on Telegram.',
    ogLocale: 'en_US',
    altLocale: 'es_ES',
    ogImage: '/opengraph-image',
    ogImageAlt: 'Francesc — Applied AI, from idea to working product',
  },
  header: {
    homeLabel: 'Francesc — home',
    skipToContent: 'Skip to content',
    navLabel: 'Primary',
    sectionsLabel: 'Sections',
    nav: [
      { id: 'projects', label: 'Projects' },
      { id: 'services', label: 'Services' },
      { id: 'method', label: 'Method' },
      { id: 'faq', label: 'FAQ' },
    ],
    contactCta: 'Contact us',
    langSwitch: {
      label: 'ES',
      href: '/es',
      ariaLabel: 'Read this page in Spanish',
      lang: 'es',
    },
  },
  hero: {
    badge: {
      text: 'Agent REIC is live',
      href: PROJECT_LINK_REIC,
      ariaLabel: 'Agent REIC is live — open reic.francesc.cc in a new tab',
    },
    titleLead: 'Applied AI,',
    titleAccent: 'from idea to working product.',
    lead: 'Francesc designs and builds applied AI products and advises companies on AI strategy, implementation, data and MLOps. Real estate is one of the sectors we serve.',
    primaryCta: 'See projects',
    telegramCta: 'Message on Telegram',
    telegramAria: 'Chat with us on Telegram',
    focus: ['AI product strategy', 'Implementation & MLOps', 'Real estate advisory'],
  },
  projects: {
    eyebrow: 'Portfolio',
    title: 'Projects',
    lead: 'Three AI agents built as a working example for retail real-estate investors. Agent REIC is available today; Agent Novik and Agent UpBrick are in development.',
    statusLive: 'Available',
    statusSoon: 'Coming soon',
    soonNote: 'In development — no link yet.',
    footnote:
      'The portfolio is not limited to real estate. Projects from any sector will be added here as they launch.',
    items: [
      {
        id: 'reic',
        name: 'Agent REIC',
        sector: 'Real estate investment analysis',
        status: 'live',
        problem:
          'Retail investors rarely have a fast, structured way to test a deal — return, risk and cash flow — before committing capital.',
        logo: '/images/agent-reic.png',
        logoWidth: 193,
        logoHeight: 200,
        href: PROJECT_LINK_REIC,
        linkLabel: 'Visit Agent REIC',
      },
      {
        id: 'novik',
        name: 'Agent Novik',
        sector: 'Renovations, timelines & contractors',
        status: 'soon',
        problem:
          'Planning a renovation means juggling scope, budget, schedules and contractors without a single reliable view.',
        logo: '/images/agent-novik.png',
        logoWidth: 218,
        logoHeight: 200,
      },
      {
        id: 'upbrick',
        name: 'Agent UpBrick',
        sector: 'Curated property marketplace',
        status: 'soon',
        problem:
          'Investor-grade properties are hard to find on traditional portals, and access is rarely curated for subscribers.',
        logo: '/images/agent-upbrick.png',
        logoWidth: 230,
        logoHeight: 200,
      },
    ],
  },
  services: {
    eyebrow: 'Capabilities',
    title: 'Services',
    lead: 'Three services for companies and investors. Every engagement starts with a short assessment so scope and effort are grounded in your case.',
    labels: {
      whoFor: 'Who it is for',
      problem: 'Problem it solves',
      scope: 'Scope',
      deliverables: 'Deliverables',
      engagements: 'Engagement models',
    },
    items: [
      {
        id: 'strategy',
        name: 'AI Product Strategy Consulting',
        whoFor:
          'Founders, owners and product leaders deciding where AI creates value — or fixing an AI product that is not delivering.',
        problem:
          'Many AI ideas, little clarity on the value proposition, the segment to serve first, what to build and how to govern it.',
        scope:
          'Value proposition, segmentation, roadmap, PoC/MVP definition, AI experience design and governance.',
        deliverables: [
          'Value proposition and target segments',
          'Prioritized AI roadmap',
          'PoC or MVP definition',
          'AI experience and governance guidelines',
        ],
        engagements: 'Diagnosis, sprints, implementation or retainer.',
        cta: 'Discuss your strategy',
      },
      {
        id: 'implementation',
        name: 'AI Implementation, Data & MLOps',
        whoFor:
          'Companies that have decided to use AI and need it built, deployed and running reliably.',
        problem:
          'Models that stay in notebooks, fragmented data, and no monitoring or ownership once the system goes live.',
        scope:
          'Data pipelines, ML architecture, model selection and integration, deployment, monitoring, documentation and training.',
        deliverables: [
          'Data pipelines and ML architecture',
          'Model selection and integration',
          'Deployed system with monitoring',
          'Documentation and team training',
        ],
        cta: 'Scope an implementation',
      },
      {
        id: 'advisory',
        name: 'Real Estate Advisory & Portfolio Management',
        whoFor:
          'Property owners and investors who want decisions backed by analysis and due diligence.',
        problem:
          'Acquisitions, sales and portfolio decisions made without structured numbers or proper due diligence.',
        scope:
          'Investment analysis (NPV, IRR, cash flow, sensitivity), legal, technical and tax due diligence, acquisition and sale, optimization and proptech.',
        deliverables: [
          'Investment analysis: NPV, IRR, cash flow and sensitivity',
          'Legal, technical and tax due diligence',
          'Acquisition, sale and optimization plan',
          'Optimization and proptech roadmap',
        ],
        cta: 'Review your portfolio',
      },
    ],
  },
  method: {
    eyebrow: 'Method',
    title: 'How we work',
    lead: 'A four-step method that takes an applied AI idea to a working product — or delivers the analysis you need to make an investment decision.',
    deliverablesTitle: 'What you get',
    deliverables: [
      'Assessment summary with findings and risks',
      'Roadmap with milestones and priorities',
      'Working PoC or MVP, or a due diligence report',
      'Deployment, monitoring and documentation',
      'Training for the team that runs it',
    ],
    steps: [
      {
        title: 'Assessment',
        description:
          'We review your goals, data, operations and constraints to establish where AI can realistically create value.',
      },
      {
        title: 'Strategy & roadmap',
        description:
          'We define the value proposition, priorities, architecture and a roadmap with clear milestones.',
      },
      {
        title: 'PoC/MVP or due diligence',
        description:
          'We build the smallest version that proves value, or run the investment analysis and due diligence.',
      },
      {
        title: 'Deployment & improvement',
        description:
          'We deploy, monitor and document the system, train your team and iterate on real usage.',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Testimonials',
    title: 'What clients say',
    lead: 'Quotes are published only when they come from real, verifiable clients.',
    items: [],
  },
  partners: {
    eyebrow: 'Partners',
    title: 'Join as Partner',
    lead: 'We collaborate with companies and professionals whose work complements applied AI projects and real estate advisory. If your services add value for our clients or investors, tell us what you do and how you work.',
    cta: 'Talk about a partnership',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    lead: 'Direct answers about who is behind Francesc, what the projects are and how to start working together.',
    items: [
      {
        question: 'Who is Francesc?',
        answer:
          'Francesc is an applied AI studio operated by Francesc LLC. It designs and builds AI products, and advises companies on AI product strategy, implementation, data and MLOps. Real estate is one of the sectors it serves.',
      },
      {
        question: 'What projects are shown on this site?',
        answer:
          'Three AI agents for retail real-estate investors: Agent REIC, available now for investment analysis; Agent Novik, coming soon for renovations, timelines and contractors; and Agent UpBrick, coming soon as a curated property marketplace for subscribers.',
      },
      {
        question: 'What services does Francesc offer?',
        answer:
          'AI Product Strategy Consulting, AI Implementation, Data & MLOps, and Real Estate Advisory & Portfolio Management.',
      },
      {
        question: 'Does Francesc only work with real estate companies?',
        answer:
          'No. Applied AI is the core of the practice and projects can come from any sector. Real estate is one area of service, with its own advisory practice.',
      },
      {
        question: 'How do I contact Francesc?',
        answer:
          'Send a message on Telegram for the fastest reply, or email sales@francesc.cc. You can write in English or Spanish.',
      },
      {
        question: 'How is an engagement priced?',
        answer:
          'Every engagement is scoped after an initial assessment and quoted in a written proposal. There is no public price list.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Contact',
    titleLead: 'Ready to move from an idea',
    titleAccent: 'to a working product?',
    lead: 'Tell us what you want to build or evaluate. You will get a reply with the next useful step — in English or Spanish.',
    telegramCta: 'Chat on Telegram',
    emailAria: `Email us at ${CONTACT_EMAIL}`,
    note: 'No forms or funnels — just a direct conversation.',
  },
  footer: {
    tagline: 'Applied AI, from idea to working product.',
    legalTitle: 'Legal',
    socialTitle: 'Follow',
    legal: [
      { label: 'Privacy Policy', href: LEGAL.privacy },
      { label: 'Terms of Service', href: LEGAL.terms },
      { label: 'Cookie Policy', href: LEGAL.cookies },
    ],
    social: [{ label: 'LinkedIn', href: SOCIAL.linkedin }],
    rights: 'All rights reserved.',
  },
  contact: {
    copyEmail: 'Copy email address',
    emailCopied: 'Email address copied to clipboard.',
  },
  cookieBanner: {
    message:
      'We use essential cookies to run this site. With your consent we also use analytics cookies to understand how the site is used.',
    accept: 'Accept analytics',
    reject: 'Essential only',
    policyLabel: 'Cookie Policy',
    settings: 'Cookie settings',
  },
}
