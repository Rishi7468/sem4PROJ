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
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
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
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Anomaly Detection
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={isMonitoring ? "default" : "secondary"}>{isMonitoring ? "Active" : "Paused"}</Badge>
            <Button variant="outline" size="sm" onClick={() => setIsMonitoring(!isMonitoring)}>
              {isMonitoring ? "Pause" : "Resume"}
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Active Alerts */}
        {activeAlerts.length > 0 && (
          <div className="space-y-3">
            <h4 className="font-medium text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              Active Alerts ({activeAlerts.length})
            </h4>
            {activeAlerts.map((alert) => {
              const AlertIcon = getAlertIcon(alert.type)
              return (
                <Alert key={alert.id} className="border-destructive/20">
                  <AlertIcon className="h-4 w-4" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{alert.timestamp.toLocaleTimeString()}</span>
                    </div>
                    <AlertDescription className="mb-3">{alert.message}</AlertDescription>
                    <Button size="sm" variant="outline" onClick={() => resolveAlert(alert.id)} className="h-7">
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
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">
              {isMonitoring ? "No anomalies detected. All systems normal." : "Monitoring paused."}
            </p>
          </div>
        )}

        {/* Recent Resolved Alerts */}
        {resolvedAlerts.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground">Recently Resolved ({resolvedAlerts.length})</h4>
            {resolvedAlerts.slice(0, 2).map((alert) => {
              const AlertIcon = getAlertIcon(alert.type)
              return (
                <div key={alert.id} className="flex items-center gap-3 p-2 bg-muted/30 rounded-lg opacity-60">
                  <AlertIcon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground line-through">{alert.message}</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
