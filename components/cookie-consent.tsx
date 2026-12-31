'use client'

import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'
import type { SiteContent } from '@/lib/content/types'
import { LEGAL } from '@/lib/site'

type ConsentValue = 'accepted' | 'rejected'

const CONSENT_COOKIE = 'francesc_cookie_consent'
const REOPEN_EVENT = 'francesc:cookie-settings'
const DAY_SECONDS = 60 * 60 * 24

function readConsent(): ConsentValue | null {
  const entry = document.cookie.split('; ').find((row) => row.startsWith(`${CONSENT_COOKIE}=`))
  if (!entry) return null
  const value = entry.slice(CONSENT_COOKIE.length + 1)
  return value === 'accepted' || value === 'rejected' ? value : null
}

function saveConsent(value: ConsentValue) {
  const maxAge = value === 'accepted' ? DAY_SECONDS * 365 : DAY_SECONDS * 180
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax`
}

export function CookieConsent({ copy }: { copy: SiteContent['cookieBanner'] }) {
  const [consent, setConsent] = useState<ConsentValue | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const stored = readConsent()
    setConsent(stored)
    setIsOpen(stored === null)

    const reopen = () => {
      setConsent(null)
      setIsOpen(true)
    }
    window.addEventListener(REOPEN_EVENT, reopen)
    return () => window.removeEventListener(REOPEN_EVENT, reopen)
  }, [])

  function choose(value: ConsentValue) {
    saveConsent(value)
    setConsent(value)
    setIsOpen(false)
  }

  return (
    <>
      {isOpen ? (
        <aside
          aria-label={copy.settings}
          className="fixed inset-x-0 bottom-0 z-[70] border-t border-bronze/30 bg-ink/95 backdrop-blur"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between">
            <p className="text-[13px] leading-relaxed text-muted text-pretty">
              {copy.message}{' '}
              <a
                href={LEGAL.cookies}
                className="text-foreground underline underline-offset-4 transition-colors hover:text-bronze"
              >
                {copy.policyLabel}
              </a>
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => choose('rejected')}
                className="rounded-full border border-border px-4 py-2 text-[13px] font-semibold text-foreground transition-colors hover:border-bronze/60"
              >
                {copy.reject}
              </button>
              <button
                type="button"
                onClick={() => choose('accepted')}
                className="rounded-full bg-bronze px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-bronze/90"
              >
                {copy.accept}
              </button>
            </div>
          </div>
        </aside>
      ) : null}
      {consent === 'accepted' && process.env.NODE_ENV === 'production' ? <Analytics /> : null}
    </>
  )
}

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(REOPEN_EVENT))}
      className="w-fit text-xs text-muted/80 underline underline-offset-4 transition-colors hover:text-foreground"
    >
      {label}
    </button>
  )
}
