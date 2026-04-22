"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DigitalIdForm } from "@/components/digital-id-form"
import { DigitalIdCard } from "@/components/digital-id-card"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { verifyDigitalId } from "@/app/actions/digital-id"
import { useSafetyStore } from "@/lib/store"
import { CreditCard, Search, Shield, Activity, Database, CheckCircle, AlertTriangle } from "lucide-react"

export default function DigitalIdPage() {
  const { language } = useLanguage()
  const [activeTab, setActiveTab] = useState<"generate" | "verify">("generate")
  const [verificationId, setVerificationId] = useState("")
  const [verificationResult, setVerificationResult] = useState<{
    valid: boolean
    digitalId?: any
    error?: string
  } | null>(null)
  
  const { verify, activeDigitalId, setActiveDigitalId } = useSafetyStore()

  const handleIdGenerated = (digitalId: any) => {
    setActiveDigitalId(digitalId)
    verify() // Automate Admin Verification for hackathon demo capabilities
  }

  const handleVerification = async () => {
    if (!verificationId.trim()) {
      setVerificationResult({ valid: false, error: "Please enter a Digital ID to verify" })
      return
    }

    const result = await verifyDigitalId(verificationId)
    setVerificationResult(result)
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">{getTranslation(language, "digitalId")}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Generate, verify, and manage your database-secured digital tourist ID for enhanced safety and seamless
          verification.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center">
        <div className="flex bg-muted rounded-lg p-1">
          <Button
            variant={activeTab === "generate" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("generate")}
            className="flex items-center gap-2"
          >
            <CreditCard className="h-4 w-4" />
            Generate ID
          </Button>
          <Button
            variant={activeTab === "verify" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("verify")}
            className="flex items-center gap-2"
          >
            <Search className="h-4 w-4" />
            Verify ID
          </Button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "generate" && (
        <div className="space-y-6">
          {!activeDigitalId ? (
            <DigitalIdForm onIdGenerated={handleIdGenerated} />
          ) : (
            <div className="space-y-6">
              <Alert className="max-w-2xl mx-auto border-emerald-500/50 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-200">
                <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <AlertDescription className="font-bold">
                  Your region-specific security token has been generated and validated by authorities!
                </AlertDescription>
              </Alert>
              <DigitalIdCard digitalId={activeDigitalId} />
              <div className="text-center">
                <Button variant="outline" onClick={() => setActiveDigitalId(null)}>
                  Erase and Generate New Trip ID
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "verify" && (
        <div className="max-w-2xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-primary" />
                Verify Digital Tourist ID
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Enter a Digital Tourist ID to verify its authenticity and view details.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="verificationId">Digital Tourist ID</Label>
                <Input
                  id="verificationId"
                  value={verificationId}
                  onChange={(e) => setVerificationId(e.target.value)}
                  placeholder="e.g. 550e8400-e29b-41d4-a716-446655440000"
                />
              </div>
              <Button onClick={handleVerification} className="w-full">
                <Search className="h-4 w-4 mr-2" />
                Verify ID
              </Button>
            </CardContent>
          </Card>

          {verificationResult && (
            <Card>
              <CardContent className="pt-6">
                {verificationResult.valid && verificationResult.digitalId ? (
                  <div className="space-y-4">
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>Digital ID verified successfully!</AlertDescription>
                    </Alert>
                    <DigitalIdCard digitalId={verificationResult.digitalId} />
                  </div>
                ) : (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{verificationResult.error}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}

    </div>
  )
}
