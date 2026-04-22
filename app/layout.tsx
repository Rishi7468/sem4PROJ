import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { LocationProvider } from "@/components/location-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "SafeYatra - Global Tourist Safety System",
  description:
    "Your comprehensive tourist safety companion with real-time monitoring, digital ID, and emergency features.",
  generator: "v0.app",
  manifest: "/manifest.json",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
        >
          <LocationProvider />
          <Suspense fallback={<div>Loading...</div>}>
            <Navigation />
            <main className="min-h-screen bg-background">{children}</main>
          </Suspense>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
