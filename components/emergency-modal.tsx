"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { AlertTriangle, MapPin, Clock, Shield } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

interface EmergencyModalProps {
  isOpen: boolean
  onClose: () => void
  emergencyType?: "sos" | "scam_alert" | "safety_check"
  location?: string
}

export function EmergencyModal({ isOpen, onClose, emergencyType = "sos", location }: EmergencyModalProps) {
  const [countdown, setCountdown] = useState(30)
  const [isConnecting, setIsConnecting] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    if (isOpen && emergencyType === "sos") {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            setIsConnecting(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [isOpen, emergencyType])

  const handleCancel = () => {
    setCountdown(30)
    setIsConnecting(false)
    onClose()
  }

  const handleConnect = () => {
    setIsConnecting(true)
    // Simulate connection to authorities
    setTimeout(() => {
      onClose()
    }, 3000)
  }

  const getModalContent = () => {
    switch (emergencyType) {
      case "scam_alert":
        return {
          title: t("scam_alert_title"),
          message: t("scam_alert_message"),
          icon: <AlertTriangle className="w-12 h-12 text-orange-500" />,
          actions: (
            <div className="flex gap-3">
              <Button onClick={onClose} variant="outline" className="bg-blue-600 text-white hover:bg-blue-700">
                {t("acknowledge")}
              </Button>
              <Button onClick={handleConnect} className="bg-blue-600 text-white hover:bg-blue-700">
                {t("get_help")}
              </Button>
            </div>
          ),
        }
      case "safety_check":
        return {
          title: t("safety_check_title"),
          message: t("safety_check_message"),
          icon: <Shield className="w-12 h-12 text-blue-500" />,
          actions: (
            <div className="flex gap-3">
              <Button onClick={onClose} className="bg-green-600 text-white hover:bg-green-700">
                {t("yes_safe")}
              </Button>
              <Button onClick={handleConnect} className="bg-red-600 text-white hover:bg-red-700">
                {t("no_need_help")}
              </Button>
            </div>
          ),
        }
      default:
        return {
          title: t("emergency_alert"),
          message: isConnecting ? t("connecting_authorities") : t("emergency_countdown", { seconds: countdown }),
          icon: <AlertTriangle className="w-12 h-12 text-red-500" />,
          actions:
            !isConnecting && countdown > 0 ? (
              <Button onClick={handleCancel} variant="outline" className="bg-blue-600 text-white hover:bg-blue-700">
                {t("cancel")}
              </Button>
            ) : null,
        }
    }
  }

  const content = getModalContent()

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            {content.icon}
            {content.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-gray-600">{content.message}</p>

          {location && (
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>{new Date().toLocaleTimeString()}</span>
          </div>

          {isConnecting && (
            <div className="flex items-center gap-2 text-blue-600">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              <span>{t("connecting")}</span>
            </div>
          )}
        </div>

        <div className="flex justify-end">{content.actions}</div>
      </DialogContent>
    </Dialog>
  )
}
