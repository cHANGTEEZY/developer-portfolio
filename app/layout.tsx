import { Geist, Kosugi_Maru } from "next/font/google";
import type { Metadata } from "next";

import { ExternalLinkConfirm } from "@/components/external-link/ExternalLinkConfirm";
import JsonLd from "@/components/seo/JsonLd";
import { ThemeProvider } from "@/components/theme-provider";
import { getSiteUrl, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [...siteConfig.authors],
  creator: siteConfig.creator,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.defaultOgImage,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.twitterHandle,
    images: [siteConfig.defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  /** Resolves to the current pathname for each route when metadataBase is set */
  alternates: { canonical: "./" },
};

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

const kosugiMaru = Kosugi_Maru({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-maru",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontSans.variable,
        kosugiMaru.variable,
      )}
    >
      <body className={cn(fontSans.className, "font-maru")}>
        <JsonLd />
        <ThemeProvider>
          {children}
          <ExternalLinkConfirm />
        </ThemeProvider>
      </body>
    </html>
  );
}
