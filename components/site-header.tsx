import Image from 'next/image'
import Link from 'next/link'
import type { Lang, SiteContent } from '@/lib/content/types'

export function SiteHeader({ content, lang }: { content: SiteContent; lang: Lang }) {
  const { header } = content
  const homeHref = lang === 'en' ? '/' : '/es'

  return (
    <header className="header-gradient sticky top-0 z-40 shadow-[0_1px_0_rgba(0,0,0,0.28)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 sm:px-8">
        <Link
          href={homeHref}
          aria-label={header.homeLabel}
          className="flex shrink-0 items-center gap-2.5 rounded-md"
        >
          <Image
            src="/images/francesc-mark.png"
            alt=""
            aria-hidden
            width={188}
            height={200}
            priority
            className="h-8 w-auto"
          />
          <Image
            src="/images/francesc-wordmark.png"
            alt=""
            aria-hidden
            width={716}
            height={112}
            priority
            className="h-[1.15rem] w-auto sm:h-[1.35rem]"
          />
        </Link>

        <nav aria-label={header.navLabel} className="ml-auto hidden items-center gap-7 lg:flex">
          {header.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-[13px] font-semibold tracking-[0.01em] text-header-ink/80 transition-colors hover:text-header-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-6">
          <Link
            href={header.langSwitch.href}
            hrefLang={header.langSwitch.lang}
            lang={header.langSwitch.lang}
            aria-label={header.langSwitch.ariaLabel}
            className="rounded-full border border-header-ink/25 px-2.5 py-1 text-xs font-bold tracking-[0.08em] text-header-ink transition-colors hover:border-header-ink/60"
          >
            {header.langSwitch.label}
          </Link>
          <a
            href="#contact"
            className="rounded-full bg-header-ink px-4 py-2 text-[13px] font-semibold text-sand transition-colors hover:bg-header-ink/90"
          >
            {header.contactCta}
          </a>
        </div>
      </div>

      <nav aria-label={header.sectionsLabel} className="border-t border-header-ink/15 lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-5 py-2.5 sm:px-8">
          {header.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap text-xs font-semibold tracking-[0.02em] text-header-ink/80 transition-colors hover:text-header-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
