"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import type { DigitalTouristId } from "@/lib/blockchain-simulation"
import { Shield, Download, QrCode, Calendar, Phone, Hash, CheckCircle } from "lucide-react"
import { useState } from "react"

interface DigitalIdCardProps {
  digitalId: DigitalTouristId
}

export function DigitalIdCard({ digitalId }: DigitalIdCardProps) {
  const { language } = useLanguage()
  const [showQR, setShowQR] = useState(false)

  const downloadIdCard = () => {
    // Create a downloadable version of the ID card
    const cardData = {
      id: digitalId.id,
      name: digitalId.touristName,
      nationality: digitalId.nationality,
      passportNumber: digitalId.passportNumber,
      emergencyContact: digitalId.emergencyContact,
      issueDate: digitalId.issueDate.toISOString(),
      expiryDate: digitalId.expiryDate.toISOString(),
      blockchainHash: digitalId.blockchainHash,
      verified: digitalId.verified,
    }

    const dataStr = JSON.stringify(cardData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)

    const link = document.createElement("a")
    link.href = url
    link.download = `SafeYatra_DigitalID_${digitalId.id}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const isExpired = digitalId.expiryDate < new Date()
  const daysUntilExpiry = Math.ceil((digitalId.expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="max-w-md mx-auto">
      {/* Digital ID Card */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-2">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6" />
              <div>
                <h3 className="font-bold text-lg">{getTranslation(language, "appName")}</h3>
                <p className="text-xs opacity-90">Digital Tourist ID</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              {digitalId.verified ? "Verified" : "Pending"}
            </Badge>
          </div>
        </div>

        <CardContent className="p-6 space-y-4">
          {/* Profile Section */}
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border-2 border-primary/20">
              <AvatarImage src={digitalId.photo || "/placeholder.svg"} alt={digitalId.touristName} />
              <AvatarFallback className="text-lg font-semibold">
                {digitalId.touristName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h4 className="font-bold text-lg">{digitalId.touristName}</h4>
              <p className="text-muted-foreground">{digitalId.nationality}</p>
              <div className="flex items-center gap-1 mt-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-xs text-green-600">Blockchain Verified</span>
              </div>
            </div>
          </div>

          {/* ID Details */}
          <div className="space-y-3 pt-2 border-t">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">ID Number</p>
                <p className="font-mono text-xs">{digitalId.id}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Passport</p>
                <p className="font-mono">{digitalId.passportNumber}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-muted-foreground">Emergency Contact</p>
                <p>{digitalId.emergencyContact}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Issued</p>
                  <p>{formatDate(digitalId.issueDate)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Expires</p>
                  <p className={isExpired ? "text-destructive" : ""}>{formatDate(digitalId.expiryDate)}</p>
                </div>
              </div>
            </div>

            {/* Expiry Warning */}
            {daysUntilExpiry <= 30 && daysUntilExpiry > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-800">⚠️ ID expires in {daysUntilExpiry} days. Please renew soon.</p>
              </div>
            )}

            {isExpired && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-sm text-red-800">❌ This ID has expired. Please generate a new one.</p>
              </div>
            )}
          </div>

          {/* Blockchain Hash */}
          <div className="pt-2 border-t">
            <div className="flex items-center gap-2 mb-2">
              <Hash className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Blockchain Hash</span>
            </div>
            <p className="font-mono text-xs bg-muted p-2 rounded break-all">{digitalId.blockchainHash}</p>
          </div>

          {/* QR Code Section */}
          <div className="pt-2 border-t">
            <Button variant="outline" size="sm" onClick={() => setShowQR(!showQR)} className="w-full mb-3">
              <QrCode className="h-4 w-4 mr-2" />
              {showQR ? "Hide QR Code" : "Show QR Code"}
            </Button>

            {showQR && (
              <div className="text-center">
                <div className="bg-white p-4 rounded-lg border-2 border-dashed border-muted-foreground/30 inline-block">
                  <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded flex items-center justify-center">
                    <QrCode className="h-16 w-16 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Scan to verify ID</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -mr-10 -mt-10" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-secondary/5 rounded-full -ml-8 -mb-8" />
      </Card>

      {/* Action Buttons */}
      <div className="mt-4 space-y-2">
        <Button onClick={downloadIdCard} className="w-full bg-transparent" variant="outline">
          <Download className="h-4 w-4 mr-2" />
          {getTranslation(language, "downloadId")}
        </Button>
      </div>
    </div>
  )
}
