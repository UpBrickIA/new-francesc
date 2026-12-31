'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

type CopyLabels = { copyEmail: string; emailCopied: string }

const ACTION_BASE =
  'inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold tracking-[0.01em] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'

const ACTION_VARIANTS = {
  primary:
    'border-border bg-ink text-foreground shadow-[inset_0_1px_0_rgba(240,226,194,0.06)] hover:border-bronze/70 hover:shadow-[0_0_32px_rgba(201,148,86,0.22)]',
  outline: 'border-border bg-transparent text-foreground hover:border-bronze/60 hover:bg-sand/[0.04]',
}

// The mailto link depends on the visitor's mail client — and is blocked inside
// sandboxed preview frames — so every click also copies the address.
function useEmailCopy(email: string) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      return
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 3000)
  }

  return { copied, copy }
}

export function EmailActions({
  email,
  mailAriaLabel,
  variant,
  labels,
}: {
  email: string
  mailAriaLabel: string
  variant: 'primary' | 'outline'
  labels: CopyLabels
}) {
  const { copied, copy } = useEmailCopy(email)

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex items-center gap-2">
        <a
          href={`mailto:${email}`}
          aria-label={mailAriaLabel}
          onClick={copy}
          className={cn(ACTION_BASE, ACTION_VARIANTS[variant])}
        >
          <Mail aria-hidden className="h-4 w-4" />
          {email}
        </a>
        <button
          type="button"
          onClick={copy}
          aria-label={labels.copyEmail}
          title={labels.copyEmail}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-bronze/60 hover:text-foreground"
        >
          {copied ? (
            <Check aria-hidden className="h-4 w-4 text-bronze" />
          ) : (
            <Copy aria-hidden className="h-4 w-4" />
          )}
        </button>
      </div>
      <span role="status" aria-live="polite" className="min-h-4 text-center text-xs text-muted/85">
        {copied ? labels.emailCopied : null}
      </span>
    </div>
  )
}

export function EmailInlineLink({ email, labels }: { email: string; labels: CopyLabels }) {
  const { copied, copy } = useEmailCopy(email)

  return (
    <div className="mt-4 flex flex-col items-start gap-1.5">
      <div className="flex items-center gap-2">
        <a
          href={`mailto:${email}`}
          onClick={copy}
          className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
        >
          {email}
        </a>
        <button
          type="button"
          onClick={copy}
          aria-label={labels.copyEmail}
          title={labels.copyEmail}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-bronze/60 hover:text-foreground"
        >
          {copied ? (
            <Check aria-hidden className="h-3.5 w-3.5 text-bronze" />
          ) : (
            <Copy aria-hidden className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
      <span role="status" aria-live="polite" className="min-h-4 text-xs text-muted/85">
        {copied ? labels.emailCopied : null}
      </span>
    </div>
  )
}
