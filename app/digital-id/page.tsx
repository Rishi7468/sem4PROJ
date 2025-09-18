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
import { verifyDigitalTouristId, blockchain, type DigitalTouristId } from "@/lib/blockchain-simulation"
import { CreditCard, Search, Shield, Activity, Database, CheckCircle, AlertTriangle } from "lucide-react"

export default function DigitalIdPage() {
  const { language } = useLanguage()
  const [activeTab, setActiveTab] = useState<"generate" | "verify" | "blockchain">("generate")
  const [generatedId, setGeneratedId] = useState<DigitalTouristId | null>(null)
  const [verificationId, setVerificationId] = useState("")
  const [verificationResult, setVerificationResult] = useState<{
    valid: boolean
    digitalId?: DigitalTouristId
    error?: string
  } | null>(null)

  const handleIdGenerated = (digitalId: DigitalTouristId) => {
    setGeneratedId(digitalId)
  }

  const handleVerification = () => {
    if (!verificationId.trim()) {
      setVerificationResult({ valid: false, error: "Please enter a Digital ID to verify" })
      return
    }

    const result = verifyDigitalTouristId(verificationId)
    if (!result.valid) {
      setVerificationResult({ valid: false, error: "Digital ID not found or invalid" })
    } else {
      setVerificationResult(result)
    }
  }

  const chainInfo = blockchain.getChainInfo()

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">{getTranslation(language, "digitalId")}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Generate, verify, and manage your blockchain-secured digital tourist ID for enhanced safety and seamless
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
          <Button
            variant={activeTab === "blockchain" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("blockchain")}
            className="flex items-center gap-2"
          >
            <Database className="h-4 w-4" />
            Blockchain
          </Button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "generate" && (
        <div className="space-y-6">
          {!generatedId ? (
            <DigitalIdForm onIdGenerated={handleIdGenerated} />
          ) : (
            <div className="space-y-6">
              <Alert className="max-w-2xl mx-auto">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Your digital tourist ID has been successfully generated and secured on the blockchain!
                </AlertDescription>
              </Alert>
              <DigitalIdCard digitalId={generatedId} />
              <div className="text-center">
                <Button variant="outline" onClick={() => setGeneratedId(null)}>
                  Generate Another ID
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
                  placeholder="DID_1234567890_abcdef123"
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

      {activeTab === "blockchain" && (
        <div className="max-w-4xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Blockchain Network Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{chainInfo.totalBlocks}</div>
                  <p className="text-sm text-muted-foreground">Total Blocks</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${chainInfo.isValid ? "bg-green-500" : "bg-red-500"}`} />
                    <span className="text-lg font-semibold">{chainInfo.isValid ? "Valid" : "Invalid"}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Chain Integrity</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">Active</div>
                  <p className="text-sm text-muted-foreground">Network Status</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Blockchain Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {blockchain.getChainInfo().lastBlock && (
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Latest Block</span>
                      <span className="text-sm text-muted-foreground">
                        {chainInfo.lastBlock.timestamp.toLocaleString()}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="text-muted-foreground">Hash:</span>{" "}
                        <span className="font-mono">{chainInfo.lastBlock.hash}</span>
                      </p>
                      <p>
                        <span className="text-muted-foreground">Action:</span>{" "}
                        <span className="capitalize">{chainInfo.lastBlock.action}</span>
                      </p>
                    </div>
                  </div>
                )}
                <div className="text-center py-4">
                  <p className="text-sm text-muted-foreground">
                    All transactions are secured using cryptographic hashing and distributed ledger technology.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
