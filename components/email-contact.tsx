import { Mail } from 'lucide-react'
import { cn } from '@/lib/utils'

const ACTION_BASE =
  'inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold tracking-[0.01em] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'

const ACTION_VARIANTS = {
  primary:
    'btn-sheen border-border bg-ink text-foreground shadow-[inset_0_1px_0_rgba(240,226,194,0.08),0_0_28px_-10px_rgba(201,148,86,0.55)] hover:border-bronze/70 hover:shadow-[0_0_36px_rgba(201,148,86,0.28)]',
  outline: 'border-border bg-transparent text-foreground hover:border-bronze/60 hover:bg-sand/[0.04]',
}

export function EmailActions({
  email,
  mailAriaLabel,
  variant,
}: {
  email: string
  mailAriaLabel: string
  variant: 'primary' | 'outline'
}) {
  return (
    <a
      href={`mailto:${email}`}
      aria-label={mailAriaLabel}
      className={cn(ACTION_BASE, ACTION_VARIANTS[variant])}
    >
      <Mail aria-hidden className="h-4 w-4" />
      {email}
    </a>
  )
}

export function EmailInlineLink({ email }: { email: string }) {
  return (
    <a
      href={`mailto:${email}`}
      className="mt-4 inline-block text-sm font-medium text-foreground underline-offset-4 hover:underline"
    >
      {email}
    </a>
  )
}
