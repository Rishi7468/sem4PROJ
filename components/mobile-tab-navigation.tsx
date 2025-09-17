"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { Home, CreditCard, Map, AlertTriangle, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

const tabItems = [
  { href: "/", icon: Home, key: "dashboard" as const, label: "Home" },
  { href: "/digital-id", icon: CreditCard, key: "digitalId" as const, label: "ID" },
  { href: "/safety-map", icon: Map, key: "safetyMap" as const, label: "Map" },
  { href: "/emergency", icon: AlertTriangle, key: "emergency" as const, label: "SOS" },
  { href: "/authorities", icon: Shield, key: "authorities" as const, label: "Admin" },
]

export function MobileTabNavigation() {
  const pathname = usePathname()
  const { language } = useLanguage()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-t border-border md:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {tabItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 min-w-[60px]",
                isActive
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
            >
              <Icon className={cn("h-5 w-5 mb-1", isActive && "animate-pulse")} />
              <span className="text-xs font-medium">{getTranslation(language, item.key) || item.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
