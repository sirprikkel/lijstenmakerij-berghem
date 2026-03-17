import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Lijstenmakerij Berghem — Vakkundig Inlijstwerk Op Maat',
  description: 'Ambachtelijke lijstenmakerij in Berghem. Fotolijsten, schilderijlijsten, passe-partouts en doeken opspannen. Persoonlijke service door Joachim van Dijk.',
}

export const viewport: Viewport = {
  themeColor: '#0d0d0d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
