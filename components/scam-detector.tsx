"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, X, MapPin } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

interface ScamAlert {
  id: string
  location: string
  riskLevel: "low" | "medium" | "high"
  description: string
  timestamp: Date
}

export function ScamDetector() {
  const [alerts, setAlerts] = useState<ScamAlert[]>([])
  const [currentZone, setCurrentZone] = useState<"safe" | "caution" | "scam" | null>(null)
  const { language } = useLanguage()

  useEffect(() => {
    const checkScamZones = () => {
      const zones = ["safe", "caution", "scam"] as const
      const randomZone = zones[Math.floor(Math.random() * zones.length)]

      if (randomZone === "scam" && currentZone !== "scam") {
        const newAlert: ScamAlert = {
          id: Date.now().toString(),
          location: "Connaught Place Market Area",
          riskLevel: "high",
          description: "Be cautious — this area is known for tourist scams.",
          timestamp: new Date(),
        }
        setAlerts((prev) => [newAlert, ...prev.slice(0, 2)])
      }

      setCurrentZone(randomZone)
    }

    // Check every 30 seconds for demo
    const interval = setInterval(checkScamZones, 30000)
    checkScamZones() // Initial check

    return () => clearInterval(interval)
  }, [currentZone])

  const dismissAlert = (alertId: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== alertId))
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-[#F97316] text-white"
      case "medium":
        return "bg-[#F97316]/20 text-[#F97316]"
      case "low":
        return "bg-[#059669]/20 text-[#059669]"
      default:
        return "bg-[#E2E8F0] text-[#475569]"
    }
  }

  return (
    <div className="space-y-4">
      {/* Current Zone Status */}
      <Card className="border-l-4 border-l-[#F97316]">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-[#F97316]" />
            <div>
              <h3 className="font-semibold text-[#1E293B]">Current Area Status</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge
                  className={getRiskColor(
                    currentZone === "scam" ? "high" : currentZone === "caution" ? "medium" : "low",
                  )}
                >
                  {currentZone === "scam" ? "Scam Risk Zone" : currentZone === "caution" ? "Caution Zone" : "Safe Zone"}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Alerts */}
      {alerts.map((alert) => (
        <div key={alert.id} className="fixed top-20 right-4 z-40 slide-in-right">
          <Card className="w-80 border-[#F97316] bg-[#F97316]/5 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-6 w-6 text-[#F97316] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-[#1E293B] mb-1">Scam Risk Alert</h3>
                  <p className="text-sm text-[#475569] mb-2">{alert.description}</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3 w-3 text-[#475569]" />
                    <span className="text-xs text-[#475569]">{alert.location}</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => dismissAlert(alert.id)}
                  className="flex-shrink-0 h-6 w-6 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}
