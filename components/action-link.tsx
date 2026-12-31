import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ActionLinkProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  external?: boolean
  icon?: ReactNode
  iconAfter?: ReactNode
  ariaLabel?: string
  className?: string
}

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold tracking-[0.01em] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0'

const VARIANTS = {
  primary:
    'btn-sheen border-border bg-ink text-foreground shadow-[inset_0_1px_0_rgba(240,226,194,0.08),0_0_28px_-10px_rgba(201,148,86,0.55)] hover:border-bronze/70 hover:shadow-[0_0_36px_rgba(201,148,86,0.28)]',
  outline:
    'border-border bg-transparent text-foreground hover:border-bronze/60 hover:bg-sand/[0.04]',
}

export function ActionLink({
  href,
  children,
  variant = 'primary',
  external = false,
  icon,
  iconAfter,
  ariaLabel,
  className,
}: ActionLinkProps) {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...externalProps}
      className={cn(BASE, VARIANTS[variant], className)}
    >
      {icon}
      {children}
      {iconAfter}
    </a>
  )
}
