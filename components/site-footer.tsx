import Image from 'next/image'
import type { LinkItem, SiteContent } from '@/lib/content/types'
import { CONTACT_EMAIL, LEGAL_NAME } from '@/lib/site'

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

export function SiteFooter({ content }: { content: SiteContent }) {
  const { footer } = content
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Image
                src="/images/francesc-mark.png"
                alt=""
                aria-hidden
                width={188}
                height={200}
                className="h-10 w-auto"
              />
              <span className="font-display text-2xl font-extrabold italic tracking-[-0.01em] text-foreground">
                FRANCESC
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">{footer.tagline}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-block text-sm font-medium text-foreground underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-20">
            <FooterGroup title={footer.legalTitle} links={footer.legal} external />
            <FooterGroup title={footer.socialTitle} links={footer.social} external />
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted/80">{`© ${year} ${LEGAL_NAME}. ${footer.rights}`}</p>
        </div>
      </div>
    </footer>
  )
}
