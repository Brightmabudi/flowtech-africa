import type { Metadata } from 'next'
import localFont from 'next/font/local'
import '@frontend/styles/globals.css'
import Loader       from '@frontend/components/Loader'
import CustomCursor from '@frontend/components/CustomCursor'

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

export const metadata: Metadata = {
  title:       'FlowTech Africa - Your Business Solutions Partner',
  description: 'Enterprise cloud, cybersecurity, managed IT services, and network connectivity across 14 African countries. ISO 27001 certified. 500+ clients.',
  keywords:    'ICT South Africa, managed IT services Africa, cloud Africa, cybersecurity Africa, FlowTech',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`} style={{ scrollBehavior: 'smooth', overflowX: 'hidden' }}>
      <body className="font-sans antialiased" style={{ overflowX: 'hidden', maxWidth: '100vw', position: 'relative' }}>
        <Loader />
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
