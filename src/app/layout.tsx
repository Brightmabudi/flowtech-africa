import type { Metadata } from 'next'
import localFont from 'next/font/local'
import '@frontend/styles/globals.css'
import Loader       from '@frontend/components/Loader'
import CustomCursor from '@frontend/components/CustomCursor'
import MotionProvider from '@frontend/components/MotionProvider'

// Fonts are self-hosted from src/fonts (variable woff2, OFL-licensed, via Fontsource)
// so builds never depend on downloading from Google Fonts. A failed download there
// left the font variables empty and the whole site fell back to Times New Roman.
const displayFont = localFont({
  src: '../fonts/space-grotesk-latin-wght-normal.woff2',
  weight: '300 700',
  variable: '--font-cabinet-grotesk',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
})
const instrumentSans = localFont({
  src: [
    { path: '../fonts/instrument-sans-latin-wght-normal.woff2', weight: '400 700', style: 'normal' },
    { path: '../fonts/instrument-sans-latin-wght-italic.woff2', weight: '400 700', style: 'italic' },
  ],
  variable: '--font-instrument-sans',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
})
const jetbrainsMono = localFont({
  src: '../fonts/jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800',
  variable: '--font-jetbrains-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'Consolas', 'monospace'],
})

const SITE_URL    = (process.env.SITE_URL ?? 'https://flowtech.africa').replace(/\/+$/, '')
const TITLE       = 'FlowTech Africa - Your Business Solutions Partner'
const DESCRIPTION = 'Proudly South African, Level 1 B-BBEE ICT partner with 20+ years of experience. AI & analytics, cloud, cybersecurity, modern workplace, networking and licensing, tailored to your business.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:       TITLE,
  description: DESCRIPTION,
  keywords:    'ICT South Africa, managed IT services, cloud, cybersecurity, AI analytics, Microsoft licensing, Pretoria, B-BBEE Level 1, FlowTech Africa',
  openGraph: {
    type:        'website',
    locale:      'en_ZA',
    url:         '/',
    siteName:    'FlowTech Africa',
    title:       TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card:        'summary_large_image',
    title:       TITLE,
    description: DESCRIPTION,
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`} style={{ scrollBehavior: 'smooth', overflowX: 'hidden' }}>
      <body className="font-sans antialiased" style={{ overflowX: 'hidden', maxWidth: '100vw', position: 'relative' }}>
        <Loader />
        <CustomCursor />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
