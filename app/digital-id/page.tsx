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
    <div className="min-h-screen relative">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/90 via-white/95 to-blue-50/90" />
        <div
          className="absolute inset-0 opacity-5 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/placeholder.svg?key=8xm2p')`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">{getTranslation(language, "digitalId")}</h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Generate, verify, and manage your blockchain-secured digital tourist ID for enhanced safety and seamless
            verification.
          </p>
        </div>

        <div className="flex justify-center px-4">
          <div className="flex bg-muted/80 backdrop-blur-sm rounded-lg p-1 w-full max-w-md">
            <Button
              variant={activeTab === "generate" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("generate")}
              className="flex items-center gap-1 md:gap-2 flex-1 text-xs md:text-sm"
            >
              <CreditCard className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden sm:inline">Generate</span>
              <span className="sm:hidden">Gen</span>
            </Button>
            <Button
              variant={activeTab === "verify" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("verify")}
              className="flex items-center gap-1 md:gap-2 flex-1 text-xs md:text-sm"
            >
              <Search className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden sm:inline">Verify</span>
              <span className="sm:hidden">Ver</span>
            </Button>
            <Button
              variant={activeTab === "blockchain" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("blockchain")}
              className="flex items-center gap-1 md:gap-2 flex-1 text-xs md:text-sm"
            >
              <Database className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden sm:inline">Blockchain</span>
              <span className="sm:hidden">Chain</span>
            </Button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "generate" && (
          <div className="space-y-4 md:space-y-6">
            {!generatedId ? (
              <DigitalIdForm onIdGenerated={handleIdGenerated} />
            ) : (
              <div className="space-y-4 md:space-y-6">
                <Alert className="max-w-2xl mx-auto bg-card/80 backdrop-blur-sm">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription className="text-sm md:text-base">
                    Your digital tourist ID has been successfully generated and secured on the blockchain!
                  </AlertDescription>
                </Alert>
                <DigitalIdCard digitalId={generatedId} />
                <div className="text-center">
                  <Button
                    variant="outline"
                    onClick={() => setGeneratedId(null)}
                    className="bg-card/80 backdrop-blur-sm"
                  >
                    Generate Another ID
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "verify" && (
          <div className="max-w-2xl mx-auto space-y-4 md:space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                  <Search className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  Verify Digital Tourist ID
                </CardTitle>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Enter a Digital Tourist ID to verify its authenticity and view details.
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="verificationId" className="text-sm">
                    Digital Tourist ID
                  </Label>
                  <Input
                    id="verificationId"
                    value={verificationId}
                    onChange={(e) => setVerificationId(e.target.value)}
                    placeholder="DID_1234567890_abcdef123"
                    className="text-sm"
                  />
                </div>
                <Button onClick={handleVerification} className="w-full">
                  <Search className="h-4 w-4 mr-2" />
                  Verify ID
                </Button>
              </CardContent>
            </Card>

            {verificationResult && (
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardContent className="pt-4 md:pt-6">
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
          <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                  <Shield className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  Blockchain Network Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                  <div className="text-center">
                    <div className="text-xl md:text-2xl font-bold text-primary">{chainInfo.totalBlocks}</div>
                    <p className="text-xs md:text-sm text-muted-foreground">Total Blocks</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${chainInfo.isValid ? "bg-green-500" : "bg-red-500"}`} />
                      <span className="text-base md:text-lg font-semibold">
                        {chainInfo.isValid ? "Valid" : "Invalid"}
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground">Chain Integrity</p>
                  </div>
                  <div className="text-center">
                    <div className="text-xl md:text-2xl font-bold text-secondary">Active</div>
                    <p className="text-xs md:text-sm text-muted-foreground">Network Status</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                  <Activity className="h-4 w-4 md:h-5 md:w-5" />
                  Recent Blockchain Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {blockchain.getChainInfo().lastBlock && (
                    <div className="p-3 md:p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm md:text-base font-medium">Latest Block</span>
                        <span className="text-xs md:text-sm text-muted-foreground">
                          {chainInfo.lastBlock.timestamp.toLocaleString()}
                        </span>
                      </div>
                      <div className="space-y-1 text-xs md:text-sm">
                        <p className="break-all">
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
                    <p className="text-xs md:text-sm text-muted-foreground">
                      All transactions are secured using cryptographic hashing and distributed ledger technology.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
