import { Geist, Kosugi_Maru } from "next/font/google"
import type { Metadata } from "next"

import { ExternalLinkConfirm } from "@/components/external-link/ExternalLinkConfirm"
import { ThemeProvider } from "@/components/theme-provider"
import { getSiteUrl, siteConfig } from "@/lib/site"
import { cn } from "@/lib/utils"
import "./globals.css"

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
}

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const kosugiMaru = Kosugi_Maru({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-maru",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontSans.variable, kosugiMaru.variable)}
    >
      <body className={cn(fontSans.className, "font-maru")}>
        <ThemeProvider>
          {children}
          <ExternalLinkConfirm />
        </ThemeProvider>
      </body>
    </html>
  )
}
