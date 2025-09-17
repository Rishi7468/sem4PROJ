import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { MobileTabNavigation } from "@/components/mobile-tab-navigation"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "SafeYatra - Global Tourist Safety System",
  description:
    "Your comprehensive tourist safety companion with real-time monitoring, digital ID, and emergency features.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          <main className="min-h-screen bg-background relative pb-20 md:pb-0">
            <div className="fixed inset-0 z-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url('/abstract-digital-network-pattern-for-tourist-safet.jpg')`,
                }}
              />
            </div>
            <div className="relative z-10">{children}</div>
          </main>
          <MobileTabNavigation />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
