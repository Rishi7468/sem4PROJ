"use client"

import { useState, useEffect } from "react"
import { EmergencyModal } from "./emergency-modal"
import { useLanguage } from "@/hooks/use-language"

export function SafetyNotifications() {
  const [showSafetyCheck, setShowSafetyCheck] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    // Set up 10-minute safety check intervals
    const interval = setInterval(
      () => {
        setShowSafetyCheck(true)
      },
      10 * 60 * 1000,
    ) // 10 minutes

    return () => clearInterval(interval)
  }, [])

  return (
    <EmergencyModal isOpen={showSafetyCheck} onClose={() => setShowSafetyCheck(false)} emergencyType="safety_check" />
  )
}
