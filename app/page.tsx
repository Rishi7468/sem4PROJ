"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SafetyScoreChart } from "@/components/safety-score-chart"
import { AnomalyDetector } from "@/components/anomaly-detector"
import { TouristProfile } from "@/components/tourist-profile"
import { SOSButton } from "@/components/sos-button"
import { EmergencyModal } from "@/components/emergency-modal"
import { SafetyNotifications } from "@/components/safety-notifications"
import { AccessibilityFeatures } from "@/components/accessibility-features"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import {
  Shield,
  MapPin,
  AlertTriangle,
  CreditCard,
  Activity,
  Users,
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
  const [showEmergencyModal, setShowEmergencyModal] = useState(false)
  const [voiceInput, setVoiceInput] = useState("")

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

  const handleEmergency = () => {
    setShowEmergencyModal(true)
    // Trigger TTS alert
    const alertEvent = new CustomEvent("safety-alert", {
      detail: { message: "Emergency alert activated. Authorities have been notified." },
    })
    window.dispatchEvent(alertEvent)
  }

  const handleVoiceInput = (text: string) => {
    setVoiceInput(text)
    console.log("Voice input received:", text)
    // Process voice commands here
    if (text.toLowerCase().includes("emergency") || text.toLowerCase().includes("help")) {
      handleEmergency()
    }
  }

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white/90 to-pink-50/80" />
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/abstract-digital-network-pattern-for-tourist-safet.jpg')`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        {/* Emergency Modal */}
        <EmergencyModal
          isOpen={showEmergencyModal}
          onClose={() => setShowEmergencyModal(false)}
          emergencyType="sos"
          location={currentLocation}
        />

        {/* Safety Notifications */}
        <SafetyNotifications />

        {/* SOS Button */}
        <SOSButton onEmergency={handleEmergency} />

        {/* Accessibility Features */}
        <AccessibilityFeatures onVoiceInput={handleVoiceInput} />

        <div className="flex flex-col space-y-3 md:flex-row md:justify-between md:items-center md:space-y-0 gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{getTranslation(language, "dashboard")}</h1>
            <p className="text-muted-foreground flex items-center gap-2 text-sm md:text-base">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{currentLocation}</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
              <Clock className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden sm:inline">Last updated:</span>
              <span>{lastUpdate.toLocaleTimeString()}</span>
            </div>

            <div className="flex items-center gap-2 md:gap-3">
              <div className="flex items-center gap-1">
                <Wifi
                  className={`h-3 w-3 md:h-4 md:w-4 ${connectionStatus.wifi ? "text-green-500" : "text-red-500"}`}
                />
                <Signal className="h-3 w-3 md:h-4 md:w-4 text-green-500" />
                <Battery className="h-3 w-3 md:h-4 md:w-4 text-green-500" />
                <span className="text-xs text-muted-foreground">{connectionStatus.battery}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Alert */}
        {isLowSafetyScore && (
          <Alert className="border-destructive bg-destructive/10">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            <AlertDescription className="text-destructive">
              {getTranslation(language, "alertLowScore")}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Left Column - Profile and Safety */}
          <div className="space-y-4 md:space-y-6">
            <TouristProfile profile={touristProfile} />
            <SafetyScoreChart score={safetyScore} previousScore={previousScore} factors={safetyFactors} />
          </div>

          {/* Middle Column - Main Stats and Actions */}
          <div className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <Card className="relative overflow-hidden bg-card/80 backdrop-blur-sm">
                <CardContent className="p-3 md:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-3 w-3 md:h-4 md:w-4 text-chart-2" />
                    <span className="text-xs md:text-sm font-medium">Active Tourists</span>
                  </div>
                  <div className="text-lg md:text-2xl font-bold">{touristData.activeTourists.toLocaleString()}</div>
                  <div className="absolute top-0 right-0 w-8 h-8 md:w-12 md:h-12 bg-chart-2/10 rounded-full -mr-4 md:-mr-6 -mt-4 md:-mt-6" />
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-card/80 backdrop-blur-sm">
                <CardContent className="p-3 md:p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-3 w-3 md:h-4 md:w-4 text-chart-1" />
                    <span className="text-xs md:text-sm font-medium">Safe Zones</span>
                  </div>
                  <div className="text-lg md:text-2xl font-bold">{touristData.safeZones}</div>
                  <div className="absolute top-0 right-0 w-8 h-8 md:w-12 md:h-12 bg-chart-1/10 rounded-full -mr-4 md:-mr-6 -mt-4 md:-mt-6" />
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                  <Activity className="h-4 w-4 md:h-5 md:w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 md:gap-3">
                  <Button
                    className="h-12 md:h-16 flex-col gap-1 md:gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm"
                    variant="default"
                  >
                    <CreditCard className="h-4 w-4 md:h-5 md:w-5" />
                    <span>{getTranslation(language, "generateId")}</span>
                  </Button>
                  <Button
                    className="h-12 md:h-16 flex-col gap-1 md:gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm"
                    variant="default"
                  >
                    <MapPin className="h-4 w-4 md:h-5 md:w-5" />
                    <span>Safety Map</span>
                  </Button>
                  <Button
                    className="h-12 md:h-16 flex-col gap-1 md:gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm"
                    onClick={handleEmergency}
                  >
                    <AlertTriangle className="h-4 w-4 md:h-5 md:w-5" />
                    <span>{getTranslation(language, "sosButton")}</span>
                  </Button>
                  <Button
                    className="h-12 md:h-16 flex-col gap-1 md:gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm"
                    variant="default"
                  >
                    <TrendingUp className="h-4 w-4 md:h-5 md:w-5" />
                    <span>Reports</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="text-base md:text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 md:space-y-3">
                  <div className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-muted/50 rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm font-medium truncate">Safety score updated</p>
                      <p className="text-xs text-muted-foreground">Current score: {safetyScore}/1000</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">2 min ago</span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-muted/50 rounded-lg">
                    <div className="w-2 h-2 bg-chart-2 rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm font-medium truncate">Location verified</p>
                      <p className="text-xs text-muted-foreground truncate">{currentLocation}</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">5 min ago</span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-muted/50 rounded-lg">
                    <div className="w-2 h-2 bg-chart-1 rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm font-medium truncate">Entered safe zone</p>
                      <p className="text-xs text-muted-foreground">Connaught Place area</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">12 min ago</span>
                  </div>
                  {voiceInput && (
                    <div className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-blue-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs md:text-sm font-medium">Voice input received</p>
                        <p className="text-xs text-muted-foreground truncate">"{voiceInput}"</p>
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0">Now</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - AI Monitoring */}
          <div className="space-y-4 md:space-y-6">
            <AnomalyDetector />

            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                  <Shield className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 md:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm">GPS Tracking</span>
                  <Badge variant="default" className="text-xs">
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm">Emergency Contacts</span>
                  <Badge variant="default" className="text-xs">
                    Connected
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm">Local Authorities</span>
                  <Badge variant="default" className="text-xs">
                    Available
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm">Data Sync</span>
                  <Badge variant="default" className="text-xs">
                    Real-time
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
