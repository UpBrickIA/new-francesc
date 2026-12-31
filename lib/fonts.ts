import { Inter, Urbanist } from 'next/font/google'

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
