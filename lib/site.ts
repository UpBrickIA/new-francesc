export const SITE_URL = 'https://francesc.cc'
export const LEGAL_NAME = 'Francesc LLC'
export const CONTACT_EMAIL = 'sales@francesc.cc'
export const PROJECT_LINK_REIC = 'https://reic.francesc.cc/'

export const SOCIAL = {
  x: 'https://x.com/Francesc_llc',
  linkedin: 'https://www.linkedin.com/company/francesc-llc',
}

export const LEGAL = {
  privacy: 'https://francesc.cc/privacidad/',
  terms: 'https://francesc.cc/terminos/',
  cookies: 'https://francesc.cc/cookies/',
}

// Single source for the Telegram link. Set NEXT_PUBLIC_TELEGRAM_URL to
// https://t.me/+<number> once the number is available.
const telegramUrl = (process.env.NEXT_PUBLIC_TELEGRAM_URL ?? '').trim()
const isPreviewEnvironment = process.env.NODE_ENV !== 'production'

export type TelegramLink = { href: string; external: boolean }

export function getTelegramLink(): TelegramLink | null {
  if (telegramUrl) return { href: telegramUrl, external: true }
  // Without a number the Telegram entry points stay visible only in preview
  // and lead to the contact section instead of an invented URL.
  if (isPreviewEnvironment) return { href: '#contact', external: false }
  return null
}
