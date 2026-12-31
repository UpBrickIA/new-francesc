import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { CookieConsent } from '@/components/cookie-consent'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { TelegramFab } from '@/components/telegram-fab'
import { VisualEffects } from '@/components/visual-effects'
import { es } from '@/lib/content/es'
import { fontDisplay, fontRoboto, fontSans } from '@/lib/fonts'
import { buildMetadata } from '@/lib/metadata'

export const metadata: Metadata = buildMetadata(es, 'es')

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#2a2a2a',
}

export default function SpanishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontRoboto.variable} bg-background`}
    >
      <body className="min-h-screen bg-background font-sans text-muted antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground"
        >
          {es.header.skipToContent}
        </a>
        <SiteHeader content={es} lang="es" />
        <main id="main">{children}</main>
        <SiteFooter content={es} lang="es" />
        <TelegramFab label={es.hero.telegramAria} />
        <CookieConsent copy={es.cookieBanner} />
        <VisualEffects />
      </body>
    </html>
  )
}
