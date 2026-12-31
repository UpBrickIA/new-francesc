import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { CookieConsent } from '@/components/cookie-consent'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { TelegramFab } from '@/components/telegram-fab'
import { VisualEffects } from '@/components/visual-effects'
import { en } from '@/lib/content/en'
import { fontDisplay, fontRoboto, fontSans } from '@/lib/fonts'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata(en, 'en')

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#2a2a2a',
}

export default function EnglishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontRoboto.variable} bg-background`}
    >
      <body className="min-h-screen bg-background font-sans text-muted antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground"
        >
          {en.header.skipToContent}
        </a>
        <SiteHeader content={en} lang="en" />
        <main id="main">{children}</main>
        <SiteFooter content={en} lang="en" />
        <TelegramFab label={en.hero.telegramAria} />
        <CookieConsent copy={en.cookieBanner} />
        <VisualEffects />
      </body>
    </html>
  )
}
