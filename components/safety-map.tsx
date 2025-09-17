"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import {
  safetyZones,
  touristMarkers,
  generateGeofenceAlerts,
  scamZones, // Added scam zones import
  type SafetyZone,
  type TouristMarker,
  type GeofenceAlert,
  type ScamZone, // Added ScamZone type
} from "@/lib/map-data"
import { MapPin, Users, Shield, AlertTriangle, Navigation, Layers } from "lucide-react"
import { EmergencyModal } from "./emergency-modal" // Added emergency modal import

export function SafetyMap() {
  const { language } = useLanguage()
  const mapRef = useRef<HTMLDivElement>(null)
  const [selectedTourist, setSelectedTourist] = useState<TouristMarker | null>(null)
  const [selectedZone, setSelectedZone] = useState<SafetyZone | null>(null)
  const [selectedScamZone, setSelectedScamZone] = useState<ScamZone | null>(null) // Added scam zone state
  const [showTourists, setShowTourists] = useState(true)
  const [showZones, setShowZones] = useState(true)
  const [showScamZones, setShowScamZones] = useState(true) // Added scam zones toggle
  const [showScamAlert, setShowScamAlert] = useState(false) // Added scam alert modal state
  const [scamAlertLocation, setScamAlertLocation] = useState<string>("") // Added scam alert location
  const [geofenceAlerts, setGeofenceAlerts] = useState<GeofenceAlert[]>([])
  const [mapCenter, setMapCenter] = useState<[number, number]>([28.6139, 77.209]) // New Delhi center
  const [zoomLevel, setZoomLevel] = useState(12)

  useEffect(() => {
    // Simulate real-time geofence alerts
    const alerts = generateGeofenceAlerts()
    setGeofenceAlerts(alerts)

    // Update alerts periodically
    const interval = setInterval(() => {
      if (Math.random() < 0.2) {
        // 20% chance to generate new alert
        const newAlert: GeofenceAlert = {
          id: `alert_${Date.now()}`,
          touristId: touristMarkers[Math.floor(Math.random() * touristMarkers.length)].id,
          touristName: touristMarkers[Math.floor(Math.random() * touristMarkers.length)].name,
          alertType: ["zone_entry", "zone_exit", "boundary_violation"][Math.floor(Math.random() * 3)] as any,
          zoneName: safetyZones[Math.floor(Math.random() * safetyZones.length)].name,
          zoneType: safetyZones[Math.floor(Math.random() * safetyZones.length)].type,
          timestamp: new Date(),
          severity: ["low", "medium", "high"][Math.floor(Math.random() * 3)] as any,
          message: "Geofence boundary crossed - monitoring status",
          acknowledged: false,
          location: [28.6 + Math.random() * 0.1, 77.2 + Math.random() * 0.1],
        }
        setGeofenceAlerts((prev) => [newAlert, ...prev.slice(0, 9)]) // Keep only 10 most recent
      }
    }, 15000) // Every 15 seconds

    const scamZoneInterval = setInterval(() => {
      if (Math.random() < 0.1) {
        // 10% chance to trigger scam zone alert
        const randomScamZone = scamZones[Math.floor(Math.random() * scamZones.length)]
        setScamAlertLocation(randomScamZone.name)
        setShowScamAlert(true)
      }
    }, 30000) // Every 30 seconds

    return () => {
      clearInterval(interval)
      clearInterval(scamZoneInterval)
    }
  }, [])

  const getZoneColor = (type: string) => {
    switch (type) {
      case "safe":
        return "bg-green-500/20 border-green-500"
      case "caution":
        return "bg-yellow-500/20 border-yellow-500"
      case "unsafe":
        return "bg-red-500/20 border-red-500"
      case "scam": // Added scam zone color
        return "bg-orange-500/20 border-orange-500"
      default:
        return "bg-gray-500/20 border-gray-500"
    }
  }

  const getTouristStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-green-500"
      case "warning":
        return "bg-yellow-500"
      case "emergency":
        return "bg-red-500"
      case "offline":
        return "bg-gray-500"
      default:
        return "bg-blue-500"
    }
  }

  const acknowledgeAlert = (alertId: string) => {
    setGeofenceAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, acknowledged: true } : alert)))
  }

  const activeAlerts = geofenceAlerts.filter((alert) => !alert.acknowledged)

  return (
    <div className="space-y-6">
      <EmergencyModal
        isOpen={showScamAlert}
        onClose={() => setShowScamAlert(false)}
        emergencyType="scam_alert"
        location={scamAlertLocation}
      />

      {/* Map Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              {getTranslation(language, "safetyMap")}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={showZones ? "default" : "outline"}
                size="sm"
                onClick={() => setShowZones(!showZones)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Layers className="h-4 w-4 mr-2" />
                Zones
              </Button>
              <Button
                variant={showScamZones ? "default" : "outline"}
                size="sm"
                onClick={() => setShowScamZones(!showScamZones)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <AlertTriangle className="h-4 w-4 mr-2" />
                Scam Zones
              </Button>
              <Button
                variant={showTourists ? "default" : "outline"}
                size="sm"
                onClick={() => setShowTourists(!showTourists)}
                className="bg-blue-600 hover:bg-blue-700 text-white" // Made button blue
              >
                <Users className="h-4 w-4 mr-2" />
                Tourists
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            ref={mapRef}
            className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg border-2 border-dashed border-muted-foreground/20 overflow-hidden"
          >
            {/* Map Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="grid grid-cols-8 grid-rows-6 h-full">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="border border-gray-300" />
                ))}
              </div>
            </div>

            {/* Safety Zones */}
            {showZones &&
              safetyZones.map((zone, index) => (
                <div
                  key={zone.id}
                  className={`absolute rounded-lg border-2 cursor-pointer transition-all hover:opacity-80 ${getZoneColor(zone.type)}`}
                  style={{
                    left: `${15 + index * 15}%`,
                    top: `${20 + (index % 3) * 25}%`,
                    width: "120px",
                    height: "80px",
                  }}
                  onClick={() => setSelectedZone(zone)}
                >
                  <div className="p-2 text-xs font-medium">
                    <div className="flex items-center gap-1">
                      <Shield className="h-3 w-3" />
                      {zone.name}
                    </div>
                    <div className="mt-1">
                      <Badge variant="outline" className="text-xs">
                        {zone.type}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}

            {/* Tourist Markers */}
            {showTourists &&
              touristMarkers.map((tourist, index) => (
                <div
                  key={tourist.id}
                  className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${25 + index * 12}%`,
                    top: `${30 + (index % 4) * 15}%`,
                  }}
                  onClick={() => setSelectedTourist(tourist)}
                >
                  <div className="relative">
                    <div
                      className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${getTouristStatusColor(tourist.status)}`}
                    />
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-lg text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                      {tourist.name}
                    </div>
                  </div>
                </div>
              ))}

            {showScamZones &&
              scamZones.map((zone, index) => (
                <div
                  key={zone.id}
                  className={`absolute rounded-lg border-2 cursor-pointer transition-all hover:opacity-80 ${getZoneColor("scam")}`}
                  style={{
                    left: `${25 + index * 18}%`,
                    top: `${15 + (index % 2) * 35}%`,
                    width: "100px",
                    height: "60px",
                  }}
                  onClick={() => setSelectedScamZone(zone)}
                >
                  <div className="p-2 text-xs font-medium">
                    <div className="flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3 text-orange-600" />
                      {zone.name}
                    </div>
                    <div className="mt-1">
                      <Badge variant="outline" className="text-xs border-orange-500 text-orange-600">
                        Scam Risk
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}

            {/* Map Center Indicator */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Navigation className="h-6 w-6 text-primary" />
            </div>

            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-xs space-y-2">
              <div className="font-medium">Legend</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span>Safe Tourist</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <span>Warning</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span>Emergency</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full" />
                  <span>Scam Zone</span>
                </div>
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-1">
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0 bg-transparent"
                onClick={() => setZoomLevel(zoomLevel + 1)}
              >
                +
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="w-8 h-8 p-0 bg-transparent"
                onClick={() => setZoomLevel(zoomLevel - 1)}
              >
                -
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map Information Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Selected Tourist Info */}
        {selectedTourist && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Tourist Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{selectedTourist.name}</h4>
                  <p className="text-sm text-muted-foreground">{selectedTourist.nationality}</p>
                </div>
                <Badge variant={selectedTourist.status === "safe" ? "default" : "destructive"}>
                  {selectedTourist.status}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Safety Score</p>
                  <p className="font-medium">{selectedTourist.safetyScore}/1000</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Last Seen</p>
                  <p className="font-medium">{selectedTourist.lastSeen.toLocaleTimeString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Digital ID</p>
                  <p className="font-medium">{selectedTourist.digitalIdVerified ? "Verified" : "Not Verified"}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Activity</p>
                  <p className="font-medium">{selectedTourist.currentActivity}</p>
                </div>
              </div>

              <div>
                <p className="text-muted-foreground text-sm">Emergency Contact</p>
                <p className="font-medium">{selectedTourist.emergencyContact}</p>
              </div>

              <Button variant="outline" size="sm" onClick={() => setSelectedTourist(null)}>
                Close
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Selected Zone Info */}
        {selectedZone && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Zone Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{selectedZone.name}</h4>
                  <p className="text-sm text-muted-foreground">{selectedZone.description}</p>
                </div>
                <Badge variant={selectedZone.type === "safe" ? "default" : "destructive"}>{selectedZone.type}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Risk Level</p>
                  <p className="font-medium">{selectedZone.riskLevel}/10</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Incidents</p>
                  <p className="font-medium">{selectedZone.incidents}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Crowd Density</p>
                  <p className="font-medium capitalize">{selectedZone.crowdDensity}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Last Updated</p>
                  <p className="font-medium">{selectedZone.lastUpdated.toLocaleDateString()}</p>
                </div>
              </div>

              {selectedZone.timeRestrictions && (
                <div>
                  <p className="text-muted-foreground text-sm">Time Restrictions</p>
                  <p className="font-medium">
                    {selectedZone.timeRestrictions.start} - {selectedZone.timeRestrictions.end}
                  </p>
                </div>
              )}

              <Button variant="outline" size="sm" onClick={() => setSelectedZone(null)}>
                Close
              </Button>
            </CardContent>
          </Card>
        )}

        {selectedScamZone && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                Scam Zone Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">{selectedScamZone.name}</h4>
                  <p className="text-sm text-muted-foreground">{selectedScamZone.description}</p>
                </div>
                <Badge variant="outline" className="border-orange-500 text-orange-600">
                  Scam Risk
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Risk Level</p>
                  <p className="font-medium">{selectedScamZone.riskLevel}/10</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Reported Scams</p>
                  <p className="font-medium">{selectedScamZone.reportedScams}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Common Scams</p>
                  <p className="font-medium">{selectedScamZone.commonScams.join(", ")}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Last Updated</p>
                  <p className="font-medium">{selectedScamZone.lastUpdated.toLocaleDateString()}</p>
                </div>
              </div>

              <div>
                <p className="text-muted-foreground text-sm">Prevention Tips</p>
                <ul className="text-sm list-disc list-inside space-y-1">
                  {selectedScamZone.preventionTips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedScamZone(null)}
                className="bg-blue-600 text-white hover:bg-blue-700"
              >
                Close
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Geofence Alerts */}
        <Card className={selectedTourist || selectedZone || selectedScamZone ? "" : "lg:col-span-2"}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                Geofence Alerts
              </div>
              <Badge variant="destructive">{activeAlerts.length} Active</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeAlerts.length > 0 ? (
              <div className="space-y-3">
                {activeAlerts.slice(0, 3).map((alert) => (
                  <Alert key={alert.id} className="border-destructive/20">
                    <AlertTriangle className="h-4 w-4" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive" className="text-xs">
                            {alert.severity.toUpperCase()}
                          </Badge>
                          <span className="text-sm font-medium">{alert.touristName}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{alert.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <AlertDescription className="mb-3">{alert.message}</AlertDescription>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Zone: {alert.zoneName}</span>
                        <Button size="sm" variant="outline" onClick={() => acknowledgeAlert(alert.id)} className="h-7">
                          Acknowledge
                        </Button>
                      </div>
                    </div>
                  </Alert>
                ))}
                {activeAlerts.length > 3 && (
                  <p className="text-sm text-muted-foreground text-center">+{activeAlerts.length - 3} more alerts...</p>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <Shield className="h-12 w-12 text-green-500 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No active geofence alerts. All tourists are safe.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
