"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Phone } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

export function SOSButton() {
  const [isActivated, setIsActivated] = useState(false)
  const { language } = useLanguage()

  const handleSOSPress = () => {
    setIsActivated(true)

    console.log("[v0] SOS ACTIVATED - Emergency alert sent to authorities and emergency contacts")

    // Reset after 5 seconds for demo
    setTimeout(() => {
      setIsActivated(false)
    }, 5000)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        size="lg"
        onClick={handleSOSPress}
        disabled={isActivated}
        className={`
          h-16 w-16 rounded-full bg-[#DC2626] hover:bg-[#DC2626]/90 text-white shadow-lg
          ${!isActivated ? "pulse-red" : ""}
          transition-all duration-200 hover:scale-105
        `}
      >
        {isActivated ? <Phone className="h-8 w-8" /> : <AlertTriangle className="h-8 w-8" />}
      </Button>

      {isActivated && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-[#DC2626] text-white px-3 py-1 rounded text-sm whitespace-nowrap">
          Emergency Alert Sent!
        </div>
      )}
    </div>
  )
}
