"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { touristMarkers, type TouristMarker } from "@/lib/map-data"
import { Users, Search, MapPin, Clock, Shield, Phone, AlertTriangle, CheckCircle } from "lucide-react"

export function TouristMonitoring() {
  const [tourists] = useState<TouristMarker[]>(touristMarkers)
  const [selectedTourist, setSelectedTourist] = useState<TouristMarker | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredTourists = tourists.filter((tourist) => {
    const matchesSearch =
      tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tourist.nationality.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || tourist.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "text-green-600 bg-green-100"
      case "warning":
        return "text-yellow-600 bg-yellow-100"
      case "emergency":
        return "text-red-600 bg-red-100"
      case "offline":
        return "text-gray-600 bg-gray-100"
      default:
        return "text-blue-600 bg-blue-100"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "safe":
        return CheckCircle
      case "warning":
        return AlertTriangle
      case "emergency":
        return AlertTriangle
      case "offline":
        return Clock
      default:
        return Shield
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 800) return "text-green-600"
    if (score >= 700) return "text-yellow-600"
    return "text-red-600"
  }

  const statusCounts = {
    safe: tourists.filter((t) => t.status === "safe").length,
    warning: tourists.filter((t) => t.status === "warning").length,
    emergency: tourists.filter((t) => t.status === "emergency").length,
    offline: tourists.filter((t) => t.status === "offline").length,
  }

  return (
    <div className="space-y-6">
      {/* Header and Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Tourist Monitoring
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{statusCounts.safe}</div>
              <p className="text-sm text-muted-foreground">Safe</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{statusCounts.warning}</div>
              <p className="text-sm text-muted-foreground">Warning</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{statusCounts.emergency}</div>
              <p className="text-sm text-muted-foreground">Emergency</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">{statusCounts.offline}</div>
              <p className="text-sm text-muted-foreground">Offline</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tourists..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              {["all", "safe", "warning", "emergency", "offline"].map((status) => (
                <Button
                  key={status}
                  variant={statusFilter === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStatusFilter(status)}
                  className="capitalize"
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tourist List and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tourists ({filteredTourists.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredTourists.map((tourist) => {
                const StatusIcon = getStatusIcon(tourist.status)
                return (
                  <div
                    key={tourist.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-muted/50 ${
                      selectedTourist?.id === tourist.id ? "border-primary bg-primary/5" : ""
                    }`}
                    onClick={() => setSelectedTourist(tourist)}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="/placeholder.svg" alt={tourist.name} />
                        <AvatarFallback>
                          {tourist.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium">{tourist.name}</h4>
                          <div
                            className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(tourist.status)}`}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {tourist.status}
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-2">{tourist.nationality}</p>

                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-4">
                            <span className={`font-medium ${getScoreColor(tourist.safetyScore)}`}>
                              Score: {tourist.safetyScore}
                            </span>
                            <span className="text-muted-foreground">{tourist.lastSeen.toLocaleTimeString()}</span>
                          </div>
                          {tourist.digitalIdVerified && (
                            <Badge variant="outline" className="text-xs">
                              ID Verified
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}

              {filteredTourists.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No tourists found matching your criteria.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tourist Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tourist Details</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedTourist ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src="/placeholder.svg" alt={selectedTourist.name} />
                    <AvatarFallback className="text-lg">
                      {selectedTourist.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{selectedTourist.name}</h3>
                    <p className="text-muted-foreground">{selectedTourist.nationality}</p>
                    <div
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-sm mt-2 ${getStatusColor(selectedTourist.status)}`}
                    >
                      {(() => {
                        const StatusIcon = getStatusIcon(selectedTourist.status)
                        return <StatusIcon className="h-4 w-4" />
                      })()}
                      {selectedTourist.status.toUpperCase()}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-muted-foreground text-sm">Safety Score</p>
                    <p className={`text-2xl font-bold ${getScoreColor(selectedTourist.safetyScore)}`}>
                      {selectedTourist.safetyScore}
                      <span className="text-sm text-muted-foreground">/1000</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Digital ID</p>
                    <p className="font-medium">
                      {selectedTourist.digitalIdVerified ? (
                        <Badge variant="default">Verified</Badge>
                      ) : (
                        <Badge variant="destructive">Not Verified</Badge>
                      )}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Emergency Contact</p>
                      <p className="font-medium">{selectedTourist.emergencyContact}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Current Location</p>
                      <p className="font-medium">
                        {selectedTourist.position[0].toFixed(4)}, {selectedTourist.position[1].toFixed(4)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Last Seen</p>
                      <p className="font-medium">{selectedTourist.lastSeen.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Current Activity</p>
                      <p className="font-medium">{selectedTourist.currentActivity}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <MapPin className="h-4 w-4 mr-2" />
                    Track Location
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Phone className="h-4 w-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Select a tourist to view details</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
