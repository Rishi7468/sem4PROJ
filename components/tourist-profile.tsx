"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { User, MapPin, Phone, Calendar, Edit } from "lucide-react"

interface TouristProfileProps {
  profile: {
    name: string
    nationality: string
    avatar?: string
    digitalIdStatus: "verified" | "pending" | "none"
    currentLocation: string
    emergencyContact: string
    visitDuration: string
    lastSeen: Date
  }
}

export function TouristProfile({ profile }: TouristProfileProps) {
  const { language } = useLanguage()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-[#059669] text-white"
      case "pending":
        return "bg-[#F97316] text-white"
      case "none":
        return "bg-[#DC2626] text-white"
      default:
        return "bg-[#E2E8F0] text-[#475569]"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "verified":
        return "Verified"
      case "pending":
        return "Pending"
      case "none":
        return "Not Generated"
      default:
        return "Unknown"
    }
  }

  return (
    <Card className="bg-white shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-[#1E293B]">
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-[#2563EB]" />
            Tourist Profile
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white bg-transparent"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Profile Header */}
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={profile.avatar || "/placeholder.svg"} alt={profile.name} />
            <AvatarFallback className="text-lg bg-[#2563EB] text-white">
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-[#1E293B]">{profile.name}</h3>
            <p className="text-[#475569]">{profile.nationality}</p>
            <Badge className={`mt-2 ${getStatusColor(profile.digitalIdStatus)}`}>
              Digital ID: {getStatusText(profile.digitalIdStatus)}
            </Badge>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#0EA5E9]" />
              <div>
                <p className="text-sm font-medium text-[#1E293B]">Current Location</p>
                <p className="text-sm text-[#475569]">{profile.currentLocation}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#0EA5E9]" />
              <div>
                <p className="text-sm font-medium text-[#1E293B]">Emergency Contact</p>
                <p className="text-sm text-[#475569]">{profile.emergencyContact}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#0EA5E9]" />
              <div>
                <p className="text-sm font-medium text-[#1E293B]">Visit Duration</p>
                <p className="text-sm text-[#475569]">{profile.visitDuration}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-4 h-4 flex items-center justify-center">
                <div className="w-2 h-2 bg-[#059669] rounded-full" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#1E293B]">Last Seen</p>
                <p className="text-sm text-[#475569]">{profile.lastSeen.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 pt-4 border-t border-[#E2E8F0]">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-[#0EA5E9] text-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-white bg-transparent"
          >
            Update Location
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white bg-transparent"
          >
            {getTranslation(language, "generateId")}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
