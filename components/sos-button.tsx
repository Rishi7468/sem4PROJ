"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

interface SOSButtonProps {
  onEmergency?: () => void
}

export function SOSButton({ onEmergency }: SOSButtonProps) {
  const [isPressed, setIsPressed] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const { t } = useLanguage()

  const handleSOSPress = () => {
    if (isPressed) return

    setIsPressed(true)
    setCountdown(3)

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          triggerEmergency()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const triggerEmergency = () => {
    // Trigger emergency alert
    onEmergency?.()

    // Reset button after 5 seconds
    setTimeout(() => {
      setIsPressed(false)
    }, 5000)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleSOSPress}
        disabled={isPressed && countdown > 0}
        className={`
          w-16 h-16 rounded-full shadow-lg transition-all duration-200
          ${isPressed ? "bg-red-600 hover:bg-red-700 animate-pulse" : "bg-blue-600 hover:bg-blue-700"}
          text-white border-2 border-white
        `}
      >
        {countdown > 0 ? <span className="text-xl font-bold">{countdown}</span> : <AlertTriangle className="w-8 h-8" />}
      </Button>

      {isPressed && countdown === 0 && (
        <div className="absolute -top-12 -left-8 bg-red-600 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap">
          {t("emergency_triggered")}
        </div>
      )}
    </div>
  )
}
