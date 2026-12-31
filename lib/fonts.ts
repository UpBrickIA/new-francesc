import { Inter, Roboto, Urbanist } from 'next/font/google'

export const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const fontDisplay = Urbanist({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-urbanist',
  display: 'swap',
})

export const fontRoboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-roboto-face',
  display: 'swap',
})
