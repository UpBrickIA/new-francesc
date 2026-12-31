import { TelegramIcon } from '@/components/telegram-icon'
import { getTelegramLink } from '@/lib/site'

export function TelegramFab({ label }: { label: string }) {
  const link = getTelegramLink()
  if (!link) return null

  const externalProps = link.external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <a
      href={link.href}
      aria-label={label}
      {...externalProps}
      className="fixed bottom-5 right-5 z-50 inline-flex h-13 w-13 items-center justify-center rounded-full border border-border bg-ink text-foreground shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:border-bronze/70 hover:text-sand sm:bottom-7 sm:right-7"
    >
      <TelegramIcon className="h-6 w-6" />
    </a>
  )
}
