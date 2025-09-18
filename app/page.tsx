"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SafetyScoreChart } from "@/components/safety-score-chart"
import { AnomalyDetector } from "@/components/anomaly-detector"
import { TouristProfile } from "@/components/tourist-profile"
import { SafetyReminder } from "@/components/safety-reminder"
import { SOSButton } from "@/components/sos-button"
import { ScamDetector } from "@/components/scam-detector"
import { EnhancedSafetyMap } from "@/components/enhanced-safety-map"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import {
  Shield,
  MapPin,
  AlertTriangle,
  CreditCard,
  Activity,
  TrendingUp,
  Clock,
  Wifi,
  Battery,
  Signal,
} from "lucide-react"
import { useState, useEffect } from "react"

// Simulate fake API data
function generateSafetyScore() {
  return Math.floor(Math.random() * 400) + 600 // 600-1000 range
}

function generateSafetyFactors() {
  return {
    location: Math.floor(Math.random() * 4) + 7, // 7-10
    timeOfDay: Math.floor(Math.random() * 3) + 6, // 6-8
    crowdDensity: Math.floor(Math.random() * 5) + 5, // 5-9
    weatherConditions: Math.floor(Math.random() * 2) + 8, // 8-9
    localEvents: Math.floor(Math.random() * 4) + 6, // 6-9
  }
}

function generateTouristData() {
  return {
    totalTourists: Math.floor(Math.random() * 1000) + 500,
    activeTourists: Math.floor(Math.random() * 800) + 400,
    safeZones: Math.floor(Math.random() * 50) + 25,
    alerts: Math.floor(Math.random() * 10) + 2,
  }
}

export default function Dashboard() {
  const { language } = useLanguage()
  const [safetyScore, setSafetyScore] = useState(850)
  const [previousScore, setPreviousScore] = useState(820)
  const [safetyFactors, setSafetyFactors] = useState(generateSafetyFactors())
  const [touristData, setTouristData] = useState(generateTouristData())
  const [currentLocation] = useState("New Delhi, India")
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [connectionStatus] = useState({ wifi: true, battery: 85, signal: 4 })
  const [safetyAlerts, setSafetyAlerts] = useState<Array<{ id: string; isSafe: boolean; timestamp: Date }>>([])

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setPreviousScore(safetyScore)
      const newScore = generateSafetyScore()
      setSafetyScore(newScore)
      setSafetyFactors(generateSafetyFactors())
      setTouristData(generateTouristData())
      setLastUpdate(new Date())
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [safetyScore])

  const isLowSafetyScore = safetyScore < 700

  const handleSafetyResponse = (isSafe: boolean) => {
    const newAlert = {
      id: Date.now().toString(),
      isSafe,
      timestamp: new Date(),
    }
    setSafetyAlerts((prev) => [newAlert, ...prev.slice(0, 4)])

    if (!isSafe) {
      console.log("[v0] SAFETY ALERT - Tourist reported unsafe, notifying emergency contacts and authorities")
    }
  }

  // Sample tourist profile
  const touristProfile = {
    name: "John Smith",
    nationality: "United States",
    avatar: "/tourist-avatar.png",
    digitalIdStatus: "verified" as const,
    currentLocation: currentLocation,
    emergencyContact: "+1-555-0123",
    visitDuration: "7 days (3 remaining)",
    lastSeen: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <SafetyReminder onResponse={handleSafetyResponse} />
      <SOSButton />

      {/* Header with Status Indicators */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1E293B]">{getTranslation(language, "dashboard")}</h1>
          <p className="text-[#475569] flex items-center gap-2 mt-1">
            <MapPin className="h-4 w-4" />
            {currentLocation}
          </p>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-[#475569]">
            <Clock className="h-4 w-4" />
            Last updated: {lastUpdate.toLocaleTimeString()}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Wifi className={`h-4 w-4 ${connectionStatus.wifi ? "text-[#059669]" : "text-[#DC2626]"}`} />
              <Signal className="h-4 w-4 text-[#059669]" />
              <Battery className="h-4 w-4 text-[#059669]" />
              <span className="text-xs text-[#475569]">{connectionStatus.battery}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Alert */}
      {isLowSafetyScore && (
        <Alert className="border-[#DC2626] bg-[#DC2626]/10">
          <AlertTriangle className="h-4 w-4 text-[#DC2626]" />
          <AlertDescription className="text-[#DC2626]">{getTranslation(language, "alertLowScore")}</AlertDescription>
        </Alert>
      )}

      <ScamDetector />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile and Safety */}
        <div className="space-y-6">
          <TouristProfile profile={touristProfile} />
          <SafetyScoreChart score={safetyScore} previousScore={previousScore} factors={safetyFactors} />
        </div>

        {/* Middle Column - Enhanced Safety Map and Actions */}
        <div className="space-y-6">
          <EnhancedSafetyMap />

          {/* Quick Actions with updated colors */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#1E293B]">
                <Activity className="h-5 w-5 text-[#2563EB]" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button className="h-16 flex-col gap-2 bg-[#2563EB] hover:bg-[#2563EB]/90 text-white">
                  <CreditCard className="h-5 w-5" />
                  <span className="text-xs">{getTranslation(language, "generateId")}</span>
                </Button>
                <Button className="h-16 flex-col gap-2 bg-[#0EA5E9] hover:bg-[#0EA5E9]/90 text-white">
                  <MapPin className="h-5 w-5" />
                  <span className="text-xs">Safety Map</span>
                </Button>
                <Button className="h-16 flex-col gap-2 bg-[#DC2626] hover:bg-[#DC2626]/90 text-white">
                  <AlertTriangle className="h-5 w-5" />
                  <span className="text-xs">{getTranslation(language, "sosButton")}</span>
                </Button>
                <Button className="h-16 flex-col gap-2 bg-[#059669] hover:bg-[#059669]/90 text-white">
                  <TrendingUp className="h-5 w-5" />
                  <span className="text-xs">Reports</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity with updated styling */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-[#1E293B]">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {safetyAlerts.slice(0, 2).map((alert) => (
                  <div key={alert.id} className="flex items-center gap-3 p-3 bg-[#E2E8F0]/50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${alert.isSafe ? "bg-[#059669]" : "bg-[#DC2626]"}`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#1E293B]">
                        Safety check: {alert.isSafe ? "Safe" : "Needs assistance"}
                      </p>
                      <p className="text-xs text-[#475569]">
                        {alert.isSafe ? "Tourist confirmed safety" : "Emergency alert sent"}
                      </p>
                    </div>
                    <span className="text-xs text-[#475569]">
                      {Math.floor((Date.now() - alert.timestamp.getTime()) / 60000)} min ago
                    </span>
                  </div>
                ))}

                <div className="flex items-center gap-3 p-3 bg-[#E2E8F0]/50 rounded-lg">
                  <div className="w-2 h-2 bg-[#2563EB] rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#1E293B]">Safety score updated</p>
                    <p className="text-xs text-[#475569]">Current score: {safetyScore}/1000</p>
                  </div>
                  <span className="text-xs text-[#475569]">2 min ago</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#E2E8F0]/50 rounded-lg">
                  <div className="w-2 h-2 bg-[#0EA5E9] rounded-full" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#1E293B]">Location verified</p>
                    <p className="text-xs text-[#475569]">{currentLocation}</p>
                  </div>
                  <span className="text-xs text-[#475569]">5 min ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - AI Monitoring */}
        <div className="space-y-6">
          <AnomalyDetector />

          {/* System Status with updated colors */}
          <Card className="bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#1E293B]">
                <Shield className="h-5 w-5 text-[#2563EB]" />
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#1E293B]">GPS Tracking</span>
                <Badge className="bg-[#059669] text-white">Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#1E293B]">Emergency Contacts</span>
                <Badge className="bg-[#059669] text-white">Connected</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#1E293B]">Local Authorities</span>
                <Badge className="bg-[#059669] text-white">Available</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#1E293B]">Scam Detection</span>
                <Badge className="bg-[#F97316] text-white">Monitoring</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
