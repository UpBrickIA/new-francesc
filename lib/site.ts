export const SITE_URL = 'https://francesc.cc'
export const LEGAL_NAME = 'Francesc LLC'
export const CONTACT_EMAIL = 'sales@francesc.cc'
export const PROJECT_LINK_REIC = 'https://reic.francesc.cc/'
export const COPYRIGHT_YEAR = 2027

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/company/francesc-llc',
}

export const LEGAL = {
  privacy: 'https://francesc.cc/privacidad/',
  terms: 'https://francesc.cc/terminos/',
  cookies: 'https://francesc.cc/cookies/',
}

export const DNB_DUNS = 'c35a5eb8133575aece8d7162dbc380a9'
export const DNB_PROFILE_URL =
  'https://www.dnb.com/business-directory/company-profiles/francesc-llc.c35a5eb8133575aece8d7162dbc380a9?referrer=SmallBusinessBadge'

export const TELEGRAM_URL = 'https://t.me/+34617447486'

export type TelegramLink = { href: string; external: boolean }

// Single source for the Telegram link used by every CTA on the site.
export function getTelegramLink(): TelegramLink {
  return { href: TELEGRAM_URL, external: true }
}
