"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Users, AlertTriangle, Shield, Layers } from "lucide-react"

interface MapZone {
  id: string
  name: string
  type: "safe" | "caution" | "danger" | "scam"
  coordinates: { lat: number; lng: number }
  radius: number
  touristCount: number
}

export function EnhancedSafetyMap() {
  const [zones, setZones] = useState<MapZone[]>([
    {
      id: "1",
      name: "India Gate Area",
      type: "safe",
      coordinates: { lat: 28.6129, lng: 77.2295 },
      radius: 500,
      touristCount: 45,
    },
    {
      id: "2",
      name: "Connaught Place Market",
      type: "scam",
      coordinates: { lat: 28.6315, lng: 77.2167 },
      radius: 300,
      touristCount: 23,
    },
    {
      id: "3",
      name: "Red Fort Surroundings",
      type: "caution",
      coordinates: { lat: 28.6562, lng: 77.241 },
      radius: 400,
      touristCount: 12,
    },
    {
      id: "4",
      name: "Chandni Chowk",
      type: "danger",
      coordinates: { lat: 28.6506, lng: 77.2334 },
      radius: 200,
      touristCount: 8,
    },
  ])

  const [selectedZone, setSelectedZone] = useState<MapZone | null>(null)
  const [showScamLayer, setShowScamLayer] = useState(true)

  const getZoneColor = (type: string) => {
    switch (type) {
      case "safe":
        return "#059669" // Emerald Green
      case "caution":
        return "#F97316" // Vibrant Orange
      case "danger":
        return "#DC2626" // Crimson Red
      case "scam":
        return "#F97316" // Vibrant Orange with stripes
      default:
        return "#E2E8F0"
    }
  }

  const getZoneIcon = (type: string) => {
    switch (type) {
      case "safe":
        return <Shield className="h-4 w-4" />
      case "caution":
        return <AlertTriangle className="h-4 w-4" />
      case "danger":
        return <AlertTriangle className="h-4 w-4" />
      case "scam":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <MapPin className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#0EA5E9]" />
            Enhanced Safety Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <Button
              size="sm"
              variant={showScamLayer ? "default" : "outline"}
              onClick={() => setShowScamLayer(!showScamLayer)}
              className="bg-[#F97316] hover:bg-[#F97316]/90"
            >
              <Layers className="h-4 w-4 mr-2" />
              Scam Risk Layer
            </Button>
          </div>

          <div className="relative bg-[#E2E8F0] rounded-lg h-64 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0EA5E9]/10 to-[#06B6D4]/10" />

            {/* Tourist marker */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-4 h-4 bg-[#0EA5E9] rounded-full border-2 border-white shadow-lg animate-pulse" />
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#0EA5E9] text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                You are here
              </div>
            </div>

            {/* Zone overlays */}
            {zones.map((zone, index) => (
              <div
                key={zone.id}
                className={`absolute rounded-full border-2 cursor-pointer transition-all hover:scale-110 ${
                  zone.type === "scam" ? "border-dashed" : "border-solid"
                }`}
                style={{
                  backgroundColor: `${getZoneColor(zone.type)}20`,
                  borderColor: getZoneColor(zone.type),
                  width: `${60 + index * 10}px`,
                  height: `${60 + index * 10}px`,
                  top: `${20 + index * 15}%`,
                  left: `${15 + index * 20}%`,
                }}
                onClick={() => setSelectedZone(zone)}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div style={{ color: getZoneColor(zone.type) }}>{getZoneIcon(zone.type)}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Zone Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Zone Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#059669] rounded-full" />
              <span className="text-sm">Safe Zones</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#F97316] rounded-full" />
              <span className="text-sm">Caution Zones</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#DC2626] rounded-full" />
              <span className="text-sm">Danger Zones</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#F97316] rounded-full border-2 border-[#F97316] border-dashed" />
              <span className="text-sm">Scam Risk Zones</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Zone Details */}
      {selectedZone && (
        <Card className="border-l-4" style={{ borderLeftColor: getZoneColor(selectedZone.type) }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getZoneIcon(selectedZone.type)}
              {selectedZone.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge style={{ backgroundColor: getZoneColor(selectedZone.type), color: "white" }}>
                  {selectedZone.type.charAt(0).toUpperCase() + selectedZone.type.slice(1)} Zone
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#475569]">
                <Users className="h-4 w-4" />
                {selectedZone.touristCount} tourists currently in area
              </div>
              {selectedZone.type === "scam" && (
                <div className="p-3 bg-[#F97316]/10 rounded-lg">
                  <p className="text-sm text-[#F97316] font-medium">
                    ⚠️ High scam risk area. Be cautious of overpriced goods, fake guides, and pickpockets.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
