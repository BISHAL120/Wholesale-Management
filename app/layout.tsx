import type { Metadata } from "next"
import { Geist_Mono, IBM_Plex_Sans, Source_Sans_3 } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { CurrencyProvider } from "@/lib/wholesale/currency-context"
import { WholesaleProvider } from "@/lib/wholesale/wholesale-store"
import { cn } from "@/lib/utils"

const sourceSans3Heading = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-heading",
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Apex Wholesale | Business Platform",
  description:
    "Wholesale business management for buyers, orders, inventory, payments, and shipments.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        fontMono.variable,
        ibmPlexSans.variable,
        sourceSans3Heading.variable
      )}
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
          <CurrencyProvider>
            <WholesaleProvider>{children}</WholesaleProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
