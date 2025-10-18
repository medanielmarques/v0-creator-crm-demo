import type React from "react"
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Geist_Mono, Source_Code_Pro as V0_Font_Source_Code_Pro, Geist_Mono as V0_Font_Geist_Mono, Nunito as V0_Font_Nunito } from 'next/font/google'

// Initialize fonts
const _sourceCodePro = V0_Font_Source_Code_Pro({ subsets: ['latin'], weight: ["200","300","400","500","600","700","800","900"] })
const _geistMono = V0_Font_Geist_Mono({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })
const _nunito = V0_Font_Nunito({ subsets: ['latin'], weight: ["200","300","400","500","600","700","800","900","1000"] })

export const metadata: Metadata = {
  title: "Creator CRM - Manage Your Brand Deals",
  description: "A lightweight CRM for content creators to manage brand partnerships and deals",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
