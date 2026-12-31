import { ArrowRight } from 'lucide-react'
import { ActionLink } from '@/components/action-link'
import { HeroLines } from '@/components/hero-lines'
import { TelegramIcon } from '@/components/telegram-icon'
import type { SiteContent } from '@/lib/content/types'
import { revealDelay } from '@/lib/motion'
import { getTelegramLink } from '@/lib/site'

export function Hero({ content }: { content: SiteContent }) {
  const { hero } = content
  const telegram = getTelegramLink()

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="glow-breathe pointer-events-none absolute inset-0 bg-[radial-gradient(75%_55%_at_50%_0%,rgba(201,148,86,0.16),transparent_72%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(62%_58%_at_50%_46%,transparent_38%,black_100%)]"
      >
        <HeroLines className="absolute inset-0 h-full w-full" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 text-center sm:px-8 sm:pb-28 sm:pt-24">
        <a
          href={hero.badge.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={hero.badge.ariaLabel}
          style={revealDelay(40)}
          className="hero-rise inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-bronze/10 px-3.5 py-1.5 font-roboto text-xs font-semibold italic tracking-[0.02em] text-sand transition-colors hover:border-bronze/70"
        >
          <span aria-hidden className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bronze opacity-70 motion-reduce:hidden" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-bronze" />
          </span>
          {hero.badge.text}
          <ArrowRight aria-hidden className="h-3.5 w-3.5" />
        </a>

        <h1
          id="hero-title"
          style={revealDelay(140)}
          className="hero-rise mx-auto mt-8 max-w-5xl font-roboto text-[clamp(2.6rem,7.2vw,5.5rem)] font-medium italic leading-[0.98] tracking-[-0.035em] text-foreground text-balance [text-shadow:0_0_70px_rgba(235,214,163,0.16)]"
        >
          {hero.titleLead}{' '}
          <span className="block italic font-semibold tracking-[-0.02em]">{hero.titleAccent}</span>
        </h1>

        <p
          style={revealDelay(240)}
          className="hero-rise mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-lg"
        >
          {hero.lead}
        </p>

        <div
          style={revealDelay(330)}
          className="hero-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <ActionLink href="#projects" iconAfter={<ArrowRight aria-hidden className="h-4 w-4" />}>
            {hero.primaryCta}
          </ActionLink>
          {telegram ? (
            <ActionLink
              href={telegram.href}
              external={telegram.external}
              variant="outline"
              icon={<TelegramIcon className="h-4 w-4" />}
              ariaLabel={hero.telegramAria}
            >
              {hero.telegramCta}
            </ActionLink>
          ) : null}
        </div>

        <ul
          style={revealDelay(420)}
          className="hero-rise mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted"
        >
          {hero.focus.map((item) => (
            <li key={item} className="font-roboto font-medium italic">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
