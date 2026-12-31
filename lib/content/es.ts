import { CONTACT_EMAIL, LEGAL, PROJECT_LINK_REIC, SOCIAL } from '@/lib/site'
import type { SiteContent } from './types'

export const es: SiteContent = {
  meta: {
    title: 'Francesc | Proyectos de IA aplicada y consultoría',
    description:
      'Proyectos de IA aplicada, consultoría de producto, MLOps y asesoría inmobiliaria. Escríbenos por Telegram.',
    ogLocale: 'es_ES',
    altLocale: 'en_US',
    ogImage: '/es/opengraph-image',
    ogImageAlt: 'Francesc — IA aplicada, de la idea al producto que funciona',
  },
  header: {
    homeLabel: 'Francesc — inicio',
    skipToContent: 'Ir al contenido',
    navLabel: 'Principal',
    sectionsLabel: 'Secciones',
    nav: [
      { id: 'projects', label: 'Proyectos' },
      { id: 'services', label: 'Servicios' },
      { id: 'method', label: 'Método' },
      { id: 'faq', label: 'FAQ' },
    ],
    contactCta: 'Contáctanos',
    langSwitch: {
      label: 'EN',
      href: '/',
      ariaLabel: 'Read this page in English',
      lang: 'en',
    },
  },
  hero: {
    badge: {
      text: 'Agent REIC ya está disponible',
      href: PROJECT_LINK_REIC,
      ariaLabel: 'Agent REIC ya está disponible — abrir reic.francesc.cc en una pestaña nueva',
    },
    titleLead: 'IA aplicada,',
    titleAccent: 'de la idea al producto que funciona.',
    lead: 'Francesc diseña y construye productos de IA aplicada y asesora a empresas en estrategia de IA, implementación, datos y MLOps. El sector inmobiliario es una de las áreas que cubrimos.',
    primaryCta: 'Ver proyectos',
    telegramCta: 'Escríbenos por Telegram',
    telegramAria: 'Escríbenos por Telegram',
    focus: ['Estrategia de producto con IA', 'Implementación y MLOps', 'Asesoría inmobiliaria'],
  },
  projects: {
    eyebrow: 'Portafolio',
    title: 'Proyectos',
    lead: 'Tres agentes de IA creados como ejemplo real para inversores inmobiliarios minoristas. Agent REIC ya está disponible; Agent Novik y Agent UpBrick están en desarrollo.',
    statusLive: 'Disponible',
    statusSoon: 'Próximamente',
    soonNote: 'En desarrollo, todavía sin enlace.',
    footnote:
      'El portfolio no se limita al sector inmobiliario. Aquí se añadirán proyectos de cualquier sector a medida que se lancen.',
    items: [
      {
        id: 'reic',
        name: 'Agent REIC',
        sector: 'Análisis de inversión inmobiliaria',
        status: 'live',
        problem:
          'Los inversores minoristas rara vez tienen una forma rápida y estructurada de evaluar una operación —retorno, riesgo y cash flow— antes de comprometer capital.',
        logo: '/images/agent-reic.png',
        logoWidth: 193,
        logoHeight: 200,
        href: PROJECT_LINK_REIC,
        linkLabel: 'Visitar Agent REIC',
      },
      {
        id: 'novik',
        name: 'Agent Novik',
        sector: 'Reformas, plazos y contratistas',
        status: 'soon',
        problem:
          'Planificar una reforma obliga a coordinar alcance, presupuesto, calendarios y contratistas sin una única vista fiable.',
        logo: '/images/agent-novik.png',
        logoWidth: 218,
        logoHeight: 200,
      },
      {
        id: 'upbrick',
        name: 'Agent UpBrick',
        sector: 'Marketplace curado de propiedades',
        status: 'soon',
        problem:
          'Las propiedades seleccionadas para inversores son difíciles de encontrar en los portales habituales y el acceso rara vez es curado.',
        logo: '/images/agent-upbrick.png',
        logoWidth: 230,
        logoHeight: 200,
      },
    ],
  },
  services: {
    eyebrow: 'Capacidades',
    title: 'Servicios',
    lead: 'Tres servicios para empresas e inversores. Cada colaboración empieza con un diagnóstico breve para que el alcance y el esfuerzo partan de tu caso concreto.',
    labels: {
      whoFor: 'Para quién es',
      problem: 'Problema que resuelve',
      scope: 'Alcance',
      deliverables: 'Entregables',
      engagements: 'Modalidades',
    },
    items: [
      {
        id: 'strategy',
        name: 'Consultoría de estrategia de producto con IA',
        whoFor:
          'Fundadores, propietarios y responsables de producto que buscan dónde aporta valor la IA o que necesitan reencauzar un producto de IA que no está funcionando.',
        problem:
          'Muchas ideas de IA y poca claridad sobre la propuesta de valor, el segmento prioritario, qué construir primero y cómo gobernarlo.',
        scope:
          'Propuesta de valor, segmentación, roadmap, definición de PoC/MVP, diseño de experiencias con IA y gobernanza.',
        deliverables: [
          'Propuesta de valor y segmentos objetivo',
          'Roadmap de IA priorizado',
          'Definición de PoC o MVP',
          'Guías de experiencia con IA y gobernanza',
        ],
        engagements: 'Diagnóstico, sprints, implementación o retainer.',
        cta: 'Hablemos de tu estrategia',
      },
      {
        id: 'implementation',
        name: 'Implementación de IA, datos y MLOps',
        whoFor:
          'Empresas que ya decidieron usar IA y necesitan construirla, desplegarla y que funcione de forma fiable.',
        problem:
          'Modelos que se quedan en cuadernos, datos dispersos y sistemas sin monitorización ni responsable cuando llegan a producción.',
        scope:
          'Pipelines de datos, arquitectura de ML, selección e integración de modelos, despliegue, monitorización, documentación y formación.',
        deliverables: [
          'Pipelines de datos y arquitectura de ML',
          'Selección e integración de modelos',
          'Sistema desplegado con monitorización',
          'Documentación y formación del equipo',
        ],
        cta: 'Definir una implementación',
      },
      {
        id: 'advisory',
        name: 'Asesoría inmobiliaria y gestión de portfolio',
        whoFor:
          'Propietarios e inversores que quieren decisiones respaldadas por análisis y due diligence.',
        problem:
          'Compras, ventas y decisiones de portfolio sin números estructurados ni la debida diligencia.',
        scope:
          'Análisis de inversión (NPV, IRR, cash flow, sensibilidad), due diligence legal, técnica y fiscal, adquisición y venta, optimización y proptech.',
        deliverables: [
          'Análisis de inversión: NPV, IRR, cash flow y sensibilidad',
          'Due diligence legal, técnica y fiscal',
          'Plan de adquisición, venta y optimización',
          'Roadmap de optimización y proptech',
        ],
        cta: 'Revisemos tu portfolio',
      },
    ],
  },
  method: {
    eyebrow: 'Método',
    title: 'Cómo trabajamos',
    lead: 'Un método de cuatro pasos que lleva una idea de IA aplicada a un producto que funciona, o que entrega el análisis necesario para decidir una inversión.',
    deliverablesTitle: 'Qué obtienes',
    deliverables: [
      'Resumen del diagnóstico con hallazgos y riesgos',
      'Roadmap con hitos y prioridades',
      'PoC o MVP funcionando, o informe de due diligence',
      'Despliegue, monitorización y documentación',
      'Formación para el equipo que lo operará',
    ],
    steps: [
      {
        title: 'Evaluación',
        description:
          'Revisamos objetivos, datos, operación y restricciones para ver dónde puede aportar valor real la IA.',
      },
      {
        title: 'Estrategia y roadmap',
        description:
          'Definimos propuesta de valor, prioridades, arquitectura y un roadmap con hitos claros.',
      },
      {
        title: 'PoC/MVP o due diligence',
        description:
          'Construimos la versión mínima que demuestra valor o hacemos el análisis de inversión y la due diligence.',
      },
      {
        title: 'Despliegue y mejora',
        description:
          'Desplegamos, monitorizamos y documentamos el sistema, formamos a tu equipo e iteramos con uso real.',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Testimonios',
    title: 'Lo que dicen los clientes',
    lead: 'Solo publicamos citas de clientes reales y verificables.',
    items: [],
  },
  partners: {
    eyebrow: 'Partners',
    title: 'Únete como partner',
    lead: 'Colaboramos con empresas y profesionales cuyo trabajo complementa los proyectos de IA aplicada y la asesoría inmobiliaria. Si tus servicios aportan valor a nuestros clientes o inversores, cuéntanos qué haces y cómo trabajas.',
    cta: 'Hablemos de colaboración',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Preguntas frecuentes',
    lead: 'Respuestas directas sobre quién está detrás de Francesc, qué son los proyectos y cómo empezar a trabajar juntos.',
    items: [
      {
        question: '¿Quién es Francesc?',
        answer:
          'Francesc es un estudio de IA aplicada operado por Francesc LLC. Diseña y construye productos de IA y asesora a empresas en estrategia de producto, implementación, datos y MLOps. El sector inmobiliario es una de las áreas que cubre.',
      },
      {
        question: '¿Qué proyectos se muestran en esta web?',
        answer:
          'Tres agentes de IA para inversores inmobiliarios minoristas: Agent REIC, disponible para análisis de inversión; Agent Novik, próximamente, para reformas, plazos y contratistas; y Agent UpBrick, próximamente, como marketplace curado de propiedades para suscriptores.',
      },
      {
        question: '¿Qué servicios ofrece Francesc?',
        answer:
          'Consultoría de estrategia de producto con IA, implementación de IA, datos y MLOps, y asesoría inmobiliaria y gestión de portfolio.',
      },
      {
        question: '¿Francesc trabaja solo con empresas inmobiliarias?',
        answer:
          'No. La IA aplicada es el centro de la práctica y los proyectos pueden venir de cualquier sector. El inmobiliario es un área de servicio con práctica de asesoría propia.',
      },
      {
        question: '¿Cómo puedo contactar con Francesc?',
        answer:
          'Escríbenos por Telegram para una respuesta más rápida o por correo a sales@francesc.cc. Puedes escribir en inglés o en español.',
      },
      {
        question: '¿Cómo se fija el precio de un proyecto?',
        answer:
          'Cada colaboración se define tras un diagnóstico inicial y se presupuesta en una propuesta escrita. No hay tarifas públicas.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Contacto',
    titleLead: '¿Listo para pasar de la idea',
    titleAccent: 'a un producto que funciona?',
    lead: 'Cuéntanos qué quieres construir o evaluar. Te responderemos con el siguiente paso útil, en inglés o en español.',
    telegramCta: 'Escríbenos por Telegram',
    emailAria: `Escríbenos por correo a ${CONTACT_EMAIL}`,
    note: 'Sin formularios ni embudos: una conversación directa.',
  },
  footer: {
    tagline: 'IA aplicada, de la idea al producto que funciona.',
    legalTitle: 'Legal',
    socialTitle: 'Síguenos',
    legal: [
      { label: 'Política de privacidad', href: LEGAL.privacy },
      { label: 'Términos del servicio', href: LEGAL.terms },
      { label: 'Política de cookies', href: LEGAL.cookies },
    ],
    social: [{ label: 'LinkedIn', href: SOCIAL.linkedin }],
    rights: 'Todos los derechos reservados.',
  },
  contact: {
    copyEmail: 'Copiar dirección de correo',
    emailCopied: 'Dirección de correo copiada al portapapeles.',
  },
  cookieBanner: {
    message:
      'Usamos cookies esenciales para que la web funcione. Si nos das tu consentimiento, usamos también cookies analíticas para entender cómo se utiliza el sitio.',
    accept: 'Aceptar analíticas',
    reject: 'Solo esenciales',
    policyLabel: 'Política de cookies',
    settings: 'Configurar cookies',
  },
}
