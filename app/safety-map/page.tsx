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
    <div className="min-h-screen relative">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-white/95 to-green-50/90" />
        <div
          className="absolute inset-0 opacity-5 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/world-map-with-safety-zones-and-tourist-locations.jpg')`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">{getTranslation(language, "safetyMap")}</h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Real-time safety monitoring with geofencing alerts, zone classifications, and tourist tracking for enhanced
            security.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-3 w-3 md:h-4 md:w-4 text-primary" />
                <span className="text-xs md:text-sm font-medium">Total Zones</span>
              </div>
              <div className="text-lg md:text-2xl font-bold">{mapStats.totalZones}</div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-3 w-3 md:h-4 md:w-4 text-green-500" />
                <span className="text-xs md:text-sm font-medium">Safe Zones</span>
              </div>
              <div className="text-lg md:text-2xl font-bold text-green-600">{mapStats.safeZones}</div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-3 w-3 md:h-4 md:w-4 text-blue-500" />
                <span className="text-xs md:text-sm font-medium">Active Tourists</span>
              </div>
              <div className="text-lg md:text-2xl font-bold">{mapStats.totalTourists}</div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-3 w-3 md:h-4 md:w-4 text-red-500" />
                <span className="text-xs md:text-sm font-medium">Emergencies</span>
              </div>
              <div className="text-lg md:text-2xl font-bold text-red-600">{mapStats.emergencyTourists}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <Shield className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
                Safe Zones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {safetyZones
                  .filter((zone) => zone.type === "safe")
                  .map((zone) => (
                    <div key={zone.id} className="flex items-center justify-between p-2 bg-green-50 rounded">
                      <span className="text-xs md:text-sm font-medium truncate flex-1 mr-2">{zone.name}</span>
                      <Badge variant="outline" className="text-green-700 border-green-300 text-xs">
                        Risk: {zone.riskLevel}/10
                      </Badge>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-yellow-500" />
                Caution Zones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {safetyZones
                  .filter((zone) => zone.type === "caution")
                  .map((zone) => (
                    <div key={zone.id} className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                      <span className="text-xs md:text-sm font-medium truncate flex-1 mr-2">{zone.name}</span>
                      <Badge variant="outline" className="text-yellow-700 border-yellow-300 text-xs">
                        Risk: {zone.riskLevel}/10
                      </Badge>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base md:text-lg flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 md:h-5 md:w-5 text-red-500" />
                Unsafe Zones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {safetyZones
                  .filter((zone) => zone.type === "unsafe")
                  .map((zone) => (
                    <div key={zone.id} className="flex items-center justify-between p-2 bg-red-50 rounded">
                      <span className="text-xs md:text-sm font-medium truncate flex-1 mr-2">{zone.name}</span>
                      <Badge variant="outline" className="text-red-700 border-red-300 text-xs">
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

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base md:text-lg">
              <Activity className="h-4 w-4 md:h-5 md:w-5" />
              Tourist Status Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-green-600 mb-2">{mapStats.safeTourists}</div>
                <p className="text-xs md:text-sm text-muted-foreground">Safe Tourists</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(mapStats.safeTourists / mapStats.totalTourists) * 100}%` }}
                  />
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-600 mb-2">{mapStats.warningTourists}</div>
                <p className="text-xs md:text-sm text-muted-foreground">Warning Status</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(mapStats.warningTourists / mapStats.totalTourists) * 100}%` }}
                  />
                </div>
              </div>

              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-red-600 mb-2">{mapStats.emergencyTourists}</div>
                <p className="text-xs md:text-sm text-muted-foreground">Emergency Cases</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-red-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(mapStats.emergencyTourists / mapStats.totalTourists) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
