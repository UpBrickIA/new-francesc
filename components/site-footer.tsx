import Link from 'next/link'
import { BrandLockup } from '@/components/brand-lockup'
import { CookieSettingsButton } from '@/components/cookie-consent'
import { DnbSeal } from '@/components/dnb-seal'
import { EmailInlineLink } from '@/components/email-contact'
import type { Lang, LinkItem, SiteContent } from '@/lib/content/types'
import { CONTACT_EMAIL, COPYRIGHT_YEAR, LEGAL_NAME } from '@/lib/site'

function FooterGroup({
  title,
  links,
  external,
}: {
  title: string
  links: LinkItem[]
  external?: boolean
}) {
  const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <div>
      <h2 className="field-label">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              {...externalProps}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter({ content, lang }: { content: SiteContent; lang: Lang }) {
  const { footer, contact, cookieBanner, header } = content
  const homeHref = lang === 'en' ? '/' : '/es'

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href={homeHref}
              aria-label={header.homeLabel}
              className="header-gradient inline-flex items-center rounded-xl px-3.5 py-2.5 shadow-[0_1px_0_rgba(0,0,0,0.28)]"
            >
              <BrandLockup />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">{footer.tagline}</p>
            <EmailInlineLink email={CONTACT_EMAIL} labels={contact} />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-20">
            <FooterGroup title={footer.legalTitle} links={footer.legal} external />
            <FooterGroup title={footer.socialTitle} links={footer.social} external />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-start gap-3">
            <p className="text-xs text-muted/80">{`© ${COPYRIGHT_YEAR} ${LEGAL_NAME}. ${footer.rights}`}</p>
            <CookieSettingsButton label={cookieBanner.settings} />
          </div>
          <DnbSeal />
        </div>
      </div>
    </footer>
  )
}
