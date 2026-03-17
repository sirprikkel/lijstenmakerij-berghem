import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'ZwartStaal — Hoogwaardige Zwarte Stalen Producten',
  description: 'Specialist in maatwerk zwart stalen deuren, tafelpoten, fotolijsten en wanddecoratie. Vakmanschap uit Nederland sinds 2018.',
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
