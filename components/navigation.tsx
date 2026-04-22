"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LanguageSelector } from "@/components/language-selector"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { Home, CreditCard, Map, AlertTriangle, Shield, Menu, Moon, Sun, Users, LogIn, LogOut } from "lucide-react"
import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { useSafetyStore } from "@/lib/store"

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/community", icon: Users, label: "Community" },
  { href: "/digital-id", icon: CreditCard, label: "Digital ID" },
  { href: "/safety-map", icon: Map, label: "Threat Map" },
  { href: "/settings", icon: Shield, label: "Settings" }
]

export function Navigation() {
  const pathname = usePathname()
  const { language } = useLanguage()
  const { theme, setTheme } = useTheme()
  const { isAuthenticated, logout } = useSafetyStore()
  const [mounted, setMounted] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Ensure theme renders safely without hydration mismatch
  useEffect(() => setMounted(true), [])

  // BUG FIX: Completely hide navigation on root Landing Page
  if (pathname === "/") return null

  return (
    <nav className="bg-background/80 backdrop-blur-md border-b border-border sticky top-0 z-[500] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-rose-500 rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform shadow-lg shadow-rose-500/20">
              <CompassIcon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-foreground tracking-tight">{getTranslation(language, "appName")}</h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated && navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`flex items-center gap-2 rounded-full px-4 ${
                      isActive 
                        ? "bg-rose-500 hover:bg-rose-600 text-white shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              )
            })}
          </div>

          {/* Tools & Auth */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSelector />
            
            {/* Theme Toggle */}
            {mounted && (
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            )}

            <div className="w-px h-6 bg-border mx-1"></div>

            {isAuthenticated ? (
               <Button onClick={logout} className="rounded-full font-bold bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-white flex items-center gap-2">
                  <LogOut className="h-4 w-4" /> Exit Access
               </Button>
            ) : (
               <Link href="/auth">
                  <Button className="rounded-full font-bold bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 flex items-center gap-2">
                     <LogIn className="h-4 w-4" /> Connect Securely
                  </Button>
               </Link>
            )}
          </div>

          {/* Mobile Override */}
          <div className="md:hidden flex items-center gap-2">
            {mounted && (
              <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-2">
              {isAuthenticated && navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      size="sm"
                      className="w-full justify-start gap-3 rounded-xl"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                )
              })}
              <div className="my-2 border-t border-border"></div>
              {isAuthenticated ? (
                <Button className="w-full justify-center gap-2 rounded-xl" onClick={() => { logout(); setIsMobileMenuOpen(false); }}>
                  <LogOut className="h-4 w-4" /> Logout
                </Button>
              ) : (
                <Link href="/auth">
                  <Button className="w-full justify-center gap-2 rounded-xl" onClick={() => setIsMobileMenuOpen(false)}>
                    <LogIn className="h-4 w-4" /> Access Account
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function CompassIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  )
}
