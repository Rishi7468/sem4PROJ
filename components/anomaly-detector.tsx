"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { Brain, AlertTriangle, CheckCircle, Clock, MapPin, Activity } from "lucide-react"

interface AnomalyAlert {
  id: string
  type: "inactivity" | "deviation" | "speed" | "location" | "pattern"
  severity: "low" | "medium" | "high"
  message: string
  timestamp: Date
  resolved: boolean
}

export function AnomalyDetector() {
  const { language } = useLanguage()
  const [alerts, setAlerts] = useState<AnomalyAlert[]>([])
  const [isMonitoring, setIsMonitoring] = useState(true)

  // Simulate AI anomaly detection
  useEffect(() => {
    if (!isMonitoring) return

    const generateRandomAlert = () => {
      const alertTypes = [
        {
          type: "inactivity" as const,
          severity: "medium" as const,
          message: getTranslation(language, "inactivityAlert"),
        },
        {
          type: "deviation" as const,
          severity: "high" as const,
          message: getTranslation(language, "deviationAlert"),
        },
        {
          type: "speed" as const,
          severity: "low" as const,
          message: "Unusual movement speed detected. Moving faster than typical tourist pace.",
        },
        {
          type: "location" as const,
          severity: "high" as const,
          message: "Entered area with elevated risk factors. Exercise additional caution.",
        },
        {
          type: "pattern" as const,
          severity: "medium" as const,
          message: "Behavioral pattern deviation detected. Different from established routine.",
        },
      ]

      const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)]

      return {
        id: Math.random().toString(36).substr(2, 9),
        ...randomAlert,
        timestamp: new Date(),
        resolved: false,
      }
    }

    // Generate alerts randomly
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        // 30% chance every 10 seconds
        setAlerts((prev) => [generateRandomAlert(), ...prev.slice(0, 4)]) // Keep only 5 most recent
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [isMonitoring, language])

  const resolveAlert = (alertId: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, resolved: true } : alert)))
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-[#DC2626] text-white"
      case "medium":
        return "bg-[#F97316] text-white"
      case "low":
        return "bg-[#059669] text-white"
      default:
        return "bg-[#E2E8F0] text-[#475569]"
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "inactivity":
        return Clock
      case "deviation":
        return MapPin
      case "speed":
        return Activity
      case "location":
        return AlertTriangle
      case "pattern":
        return Brain
      default:
        return AlertTriangle
    }
  }

  const activeAlerts = alerts.filter((alert) => !alert.resolved)
  const resolvedAlerts = alerts.filter((alert) => alert.resolved)

  return (
    <Card className="bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-[#1E293B]">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-[#2563EB]" />
            AI Anomaly Detection
          </div>
          <div className="flex items-center gap-2">
            <Badge className={isMonitoring ? "bg-[#059669] text-white" : "bg-[#475569] text-white"}>
              {isMonitoring ? "Active" : "Paused"}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMonitoring(!isMonitoring)}
              className="border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white"
            >
              {isMonitoring ? "Pause" : "Resume"}
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Active Alerts */}
        {activeAlerts.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-sm flex items-center gap-2 text-[#1E293B]">
              <AlertTriangle className="h-4 w-4 text-[#DC2626]" />
              Active Alerts ({activeAlerts.length})
            </h4>
            {activeAlerts.map((alert) => {
              const AlertIcon = getAlertIcon(alert.type)
              return (
                <Alert key={alert.id} className="border-[#DC2626]/20 bg-[#DC2626]/5">
                  <AlertIcon className="h-4 w-4 text-[#DC2626]" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`text-xs ${getSeverityColor(alert.severity)}`}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-[#475569]">{alert.timestamp.toLocaleTimeString()}</span>
                    </div>
                    <AlertDescription className="mb-3 text-[#1E293B]">{alert.message}</AlertDescription>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => resolveAlert(alert.id)}
                      className="h-7 border-[#059669] text-[#059669] hover:bg-[#059669] hover:text-white"
                    >
                      Mark as Resolved
                    </Button>
                  </div>
                </Alert>
              )
            })}
          </div>
        )}

        {/* No Active Alerts */}
        {activeAlerts.length === 0 && (
          <div className="text-center py-6">
            <CheckCircle className="h-12 w-12 text-[#059669] mx-auto mb-3" />
            <p className="text-sm text-[#475569]">
              {isMonitoring ? "No anomalies detected. All systems normal." : "Monitoring paused."}
            </p>
          </div>
        )}

        {/* Recent Resolved Alerts */}
        {resolvedAlerts.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-[#475569]">Recently Resolved ({resolvedAlerts.length})</h4>
            {resolvedAlerts.slice(0, 2).map((alert) => {
              const AlertIcon = getAlertIcon(alert.type)
              return (
                <div key={alert.id} className="flex items-center gap-3 p-2 bg-[#E2E8F0]/30 rounded-lg opacity-60">
                  <AlertIcon className="h-4 w-4 text-[#475569]" />
                  <div className="flex-1">
                    <p className="text-xs text-[#475569] line-through">{alert.message}</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-[#059669]" />
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
