"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LanguageSelector } from "@/components/language-selector"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { Home, CreditCard, Map, AlertTriangle, Shield, Menu } from "lucide-react"
import { useState } from "react"

const navItems = [
  { href: "/", icon: Home, key: "dashboard" as const },
  { href: "/digital-id", icon: CreditCard, key: "digitalId" as const },
  { href: "/safety-map", icon: Map, key: "safetyMap" as const },
  { href: "/emergency", icon: AlertTriangle, key: "emergency" as const },
  { href: "/authorities", icon: Shield, key: "authorities" as const },
]

export function Navigation() {
  const pathname = usePathname()
  const { language } = useLanguage()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-[#1E293B] border-b border-[#475569]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">{getTranslation(language, "appName")}</h1>
              <p className="text-xs text-[#E2E8F0] hidden sm:block">{getTranslation(language, "tagline")}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`flex items-center gap-2 ${
                      isActive
                        ? "bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white"
                        : "text-[#E2E8F0] hover:bg-[#475569] hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {getTranslation(language, item.key)}
                  </Button>
                </Link>
              )
            })}
          </div>

          {/* Language Selector & Mobile Menu */}
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-[#E2E8F0] hover:bg-[#475569] hover:text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#475569]">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className={`w-full justify-start gap-2 ${
                        isActive
                          ? "bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white"
                          : "text-[#E2E8F0] hover:bg-[#475569] hover:text-white"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon className="h-4 w-4" />
                      {getTranslation(language, item.key)}
                    </Button>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
