"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Shield, AlertTriangle } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"

interface SafetyReminderProps {
  onResponse: (isSafe: boolean) => void
}

export function SafetyReminder({ onResponse }: SafetyReminderProps) {
  const [isVisible, setIsVisible] = useState(false)
  const { language } = useLanguage()

  useEffect(() => {
    const interval = setInterval(
      () => {
        setIsVisible(true)
      },
      2 * 60 * 1000,
    ) // 2 minutes for demo

    // Show initial reminder after 30 seconds
    const initialTimeout = setTimeout(() => {
      setIsVisible(true)
    }, 30000)

    return () => {
      clearInterval(interval)
      clearTimeout(initialTimeout)
    }
  }, [])

  const handleResponse = (isSafe: boolean) => {
    setIsVisible(false)
    onResponse(isSafe)
  }

  if (!isVisible) return null

  return (
    <div className="fixed top-4 right-4 z-50 slide-in-right">
      <Card className="w-80 border-[#2563EB] bg-[#2563EB]/5 shadow-lg">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <Shield className="h-6 w-6 text-[#2563EB]" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-[#1E293B] mb-2">{getTranslation(language, "safetyCheck")}</h3>
              <p className="text-sm text-[#475569] mb-4">Are you safe? Please confirm your current status.</p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => handleResponse(true)}
                  className="bg-[#059669] hover:bg-[#059669]/90 text-white"
                >
                  Yes, I'm Safe
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleResponse(false)}
                  className="border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626] hover:text-white"
                >
                  <AlertTriangle className="h-4 w-4 mr-1" />
                  No, Need Help
                </Button>
              </div>
            </div>
            <Button size="sm" variant="ghost" onClick={() => setIsVisible(false)} className="flex-shrink-0 h-6 w-6 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
