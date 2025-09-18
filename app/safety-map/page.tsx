"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SafetyMap } from "@/components/safety-map"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { safetyZones, touristMarkers } from "@/lib/map-data"
import { MapPin, Users, Shield, AlertTriangle, Activity } from "lucide-react"
import { useState, useEffect } from "react"

export default function SafetyMapPage() {
  const { language } = useLanguage()
  const [mapStats, setMapStats] = useState({
    totalZones: safetyZones.length,
    safeZones: safetyZones.filter((z) => z.type === "safe").length,
    cautionZones: safetyZones.filter((z) => z.type === "caution").length,
    unsafeZones: safetyZones.filter((z) => z.type === "unsafe").length,
    totalTourists: touristMarkers.length,
    safeTourists: touristMarkers.filter((t) => t.status === "safe").length,
    warningTourists: touristMarkers.filter((t) => t.status === "warning").length,
    emergencyTourists: touristMarkers.filter((t) => t.status === "emergency").length,
  })

  useEffect(() => {
    // Update stats periodically to simulate real-time changes
    const interval = setInterval(() => {
      setMapStats((prev) => ({
        ...prev,
        safeTourists: Math.max(0, prev.safeTourists + (Math.random() > 0.5 ? 1 : -1)),
        warningTourists: Math.max(0, prev.warningTourists + (Math.random() > 0.7 ? 1 : -1)),
      }))
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">{getTranslation(language, "safetyMap")}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Real-time safety monitoring with geofencing alerts, zone classifications, and tourist tracking for enhanced
          security.
        </p>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Zones */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Total Zones</span>
            </div>
            <div className="text-2xl font-bold">{mapStats.totalZones}</div>
          </CardContent>
        </Card>

        {/* Safe Zones */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium">Safe Zones</span>
            </div>
            <div className="text-2xl font-bold text-green-600">{mapStats.safeZones}</div>
          </CardContent>
        </Card>

        {/* Active Tourists */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4 text-blue-500" />
              <span className="text-sm font-medium">Active Tourists</span>
            </div>
            <div className="text-2xl font-bold">{mapStats.totalTourists}</div>
          </CardContent>
        </Card>

        {/* Emergency Cases */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <span className="text-sm font-medium">Emergencies</span>
            </div>
            <div className="text-2xl font-bold text-red-600">{mapStats.emergencyTourists}</div>
          </CardContent>
        </Card>
      </div>

      {/* Zone Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-500" />
              Safe Zones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {safetyZones
                .filter((zone) => zone.type === "safe")
                .map((zone) => (
                  <div key={zone.id} className="flex items-center justify-between p-2 bg-green-50 rounded">
                    <span className="text-sm font-medium">{zone.name}</span>
                    <Badge variant="outline" className="text-green-700 border-green-300">
                      Risk: {zone.riskLevel}/10
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Caution Zones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {safetyZones
                .filter((zone) => zone.type === "caution")
                .map((zone) => (
                  <div key={zone.id} className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                    <span className="text-sm font-medium">{zone.name}</span>
                    <Badge variant="outline" className="text-yellow-700 border-yellow-300">
                      Risk: {zone.riskLevel}/10
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Unsafe Zones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {safetyZones
                .filter((zone) => zone.type === "unsafe")
                .map((zone) => (
                  <div key={zone.id} className="flex items-center justify-between p-2 bg-red-50 rounded">
                    <span className="text-sm font-medium">{zone.name}</span>
                    <Badge variant="outline" className="text-red-700 border-red-300">
                      Risk: {zone.riskLevel}/10
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Map Component */}
      <SafetyMap />

      {/* Tourist Status Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Tourist Status Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{mapStats.safeTourists}</div>
              <p className="text-sm text-muted-foreground">Safe Tourists</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${(mapStats.safeTourists / mapStats.totalTourists) * 100}%` }}
                />
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">{mapStats.warningTourists}</div>
              <p className="text-sm text-muted-foreground">Warning Status</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full"
                  style={{ width: `${(mapStats.warningTourists / mapStats.totalTourists) * 100}%` }}
                />
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">{mapStats.emergencyTourists}</div>
              <p className="text-sm text-muted-foreground">Emergency Cases</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: `${(mapStats.emergencyTourists / mapStats.totalTourists) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
