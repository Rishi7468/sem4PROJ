"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { generateDigitalId } from "@/app/actions/digital-id"
import { CreditCard, Upload, Loader2, CheckCircle } from "lucide-react"

interface DigitalIdFormProps {
  onIdGenerated: (digitalId: any) => void
}

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Japan",
  "India",
  "China",
  "Brazil",
  "Mexico",
  "Italy",
  "Spain",
  "Netherlands",
  "Sweden",
  "Norway",
  "Denmark",
  "Switzerland",
  "Austria",
  "Belgium",
  "Portugal",
  "Greece",
  "Turkey",
  "South Korea",
  "Singapore",
  "Thailand",
  "Malaysia",
  "Indonesia",
  "Philippines",
  "Vietnam",
  "New Zealand",
  "South Africa",
  "Argentina",
  "Chile",
  "Colombia",
  "Peru",
  "Egypt",
  "Morocco",
  "Kenya",
  "Nigeria",
  "Ghana",
  "Israel",
  "UAE",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Jordan",
  "Lebanon",
  "Russia",
  "Ukraine",
  "Poland",
  "Czech Republic",
  "Hungary",
  "Romania",
  "Bulgaria",
  "Croatia",
  "Serbia",
  "Slovenia",
  "Slovakia",
  "Estonia",
  "Latvia",
  "Lithuania",
  "Finland",
  "Iceland",
]

export function DigitalIdForm({ onIdGenerated }: DigitalIdFormProps) {
  const { language } = useLanguage()
  const [isGenerating, setIsGenerating] = useState(false)
  const [formData, setFormData] = useState({
    touristName: "",
    nationality: "",
    passportNumber: "",
    emergencyContact: "",
    targetRegion: "",
    durationBounds: "7",
    photo: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.touristName.trim()) {
      newErrors.touristName = "Tourist name is required"
    }

    if (!formData.nationality) {
      newErrors.nationality = "Nationality is required"
    }

    if (!formData.targetRegion) {
      newErrors.targetRegion = "Please declare your target region for live tracking."
    }

    if (!formData.passportNumber.trim()) {
      newErrors.passportNumber = "Passport number is required"
    } else if (formData.passportNumber.length < 6) {
      newErrors.passportNumber = "Passport number must be at least 6 characters"
    }

    if (!formData.emergencyContact.trim()) {
      newErrors.emergencyContact = "Emergency contact is required"
    } else if (!/^[+]?[1-9][\d]{0,15}$/.test(formData.emergencyContact.replace(/[\s\-$$$$]/g, ""))) {
      newErrors.emergencyContact = "Please enter a valid phone number"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsGenerating(true)

    try {
      const response = await generateDigitalId({
        touristName: formData.touristName,
        nationality: formData.nationality,
        passportNumber: formData.passportNumber,
        emergencyContact: formData.emergencyContact,
        targetRegion: formData.targetRegion,
        durationBounds: formData.durationBounds,
        photo: formData.photo,
      })

      if (response.success && response.user) {
        onIdGenerated(response.user)
        // Reset form
        setFormData({
          touristName: "",
          nationality: "",
          passportNumber: "",
          emergencyContact: "",
          targetRegion: "",
          durationBounds: "7",
          photo: "",
        })
      } else {
        setErrors({ submit: response.error || "Failed to generate ID" })
      }
    } catch (error) {
      console.error("Error generating digital ID:", error)
      setErrors({ submit: "An unexpected error occurred." })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setFormData((prev) => ({ ...prev, photo: e.target?.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-primary" />
          {getTranslation(language, "generateDigitalId")}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Create your secure blockchain-verified digital tourist ID for enhanced safety and verification.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tourist Name */}
          <div className="space-y-2">
            <Label htmlFor="touristName">{getTranslation(language, "touristName")} *</Label>
            <Input
              id="touristName"
              value={formData.touristName}
              onChange={(e) => handleInputChange("touristName", e.target.value)}
              placeholder="Enter your full name as shown on passport"
              className={errors.touristName ? "border-destructive" : ""}
            />
            {errors.touristName && <p className="text-sm text-destructive">{errors.touristName}</p>}
          </div>

          {/* Nationality */}
          <div className="space-y-2">
            <Label htmlFor="nationality">{getTranslation(language, "nationality")} *</Label>
            <Select value={formData.nationality} onValueChange={(value) => handleInputChange("nationality", value)}>
              <SelectTrigger className={errors.nationality ? "border-destructive" : ""}>
                <SelectValue placeholder="Select your nationality" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.nationality && <p className="text-sm text-destructive">{errors.nationality}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* Target Region */}
             <div className="space-y-2">
               <Label htmlFor="targetRegion">Target Region (Tracking Bound) *</Label>
               <Select value={formData.targetRegion} onValueChange={(value) => handleInputChange("targetRegion", value)}>
                 <SelectTrigger className={errors.targetRegion ? "border-destructive" : ""}>
                   <SelectValue placeholder="e.g. Himalayas" />
                 </SelectTrigger>
                 <SelectContent>
                     <SelectItem value="Himalayas">Himalayan Ranges</SelectItem>
                     <SelectItem value="Goa">Goa Coastlines</SelectItem>
                     <SelectItem value="Rajasthan">Rajasthan Desert</SelectItem>
                     <SelectItem value="Kerala">Kerala Backwaters</SelectItem>
                     <SelectItem value="Urban Delhi">Urban Delhi</SelectItem>
                 </SelectContent>
               </Select>
               {errors.targetRegion && <p className="text-sm text-destructive">{errors.targetRegion}</p>}
             </div>
             {/* Duration Bounds */}
             <div className="space-y-2">
               <Label htmlFor="durationBounds">Verification Duration</Label>
               <Select value={formData.durationBounds} onValueChange={(value) => handleInputChange("durationBounds", value)}>
                 <SelectTrigger>
                   <SelectValue placeholder="7 Days" />
                 </SelectTrigger>
                 <SelectContent>
                     <SelectItem value="3">3 Days</SelectItem>
                     <SelectItem value="7">7 Days</SelectItem>
                     <SelectItem value="14">14 Days</SelectItem>
                     <SelectItem value="30">1 Month</SelectItem>
                 </SelectContent>
               </Select>
             </div>
          </div>

          {/* Passport Number */}
          <div className="space-y-2">
            <Label htmlFor="passportNumber">{getTranslation(language, "passportNumber")} *</Label>
            <Input
              id="passportNumber"
              value={formData.passportNumber}
              onChange={(e) => handleInputChange("passportNumber", e.target.value.toUpperCase())}
              placeholder="Enter your passport number"
              className={errors.passportNumber ? "border-destructive" : ""}
            />
            {errors.passportNumber && <p className="text-sm text-destructive">{errors.passportNumber}</p>}
          </div>

          {/* Emergency Contact */}
          <div className="space-y-2">
            <Label htmlFor="emergencyContact">{getTranslation(language, "emergencyContact")} *</Label>
            <Input
              id="emergencyContact"
              value={formData.emergencyContact}
              onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
              placeholder="+1-555-0123"
              className={errors.emergencyContact ? "border-destructive" : ""}
            />
            {errors.emergencyContact && <p className="text-sm text-destructive">{errors.emergencyContact}</p>}
          </div>

          {/* Photo Upload */}
          <div className="space-y-2">
            <Label htmlFor="photo">Profile Photo (Optional)</Label>
            <div className="flex items-center gap-4">
              <Input id="photo" type="file" accept="image/*" onChange={handlePhotoUpload} className="flex-1" />
              <Button type="button" variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </div>
            {formData.photo && (
              <div className="mt-2">
                <img
                  src={formData.photo || "/placeholder.svg"}
                  alt="Profile preview"
                  className="w-20 h-20 object-cover rounded-lg border"
                />
              </div>
            )}
          </div>

          {/* Security Info */}
          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              Your digital ID will be securely saved into the central database for seamless offline verification.
            </AlertDescription>
          </Alert>

          {errors.submit && (
            <Alert variant="destructive">
              <AlertDescription>{errors.submit}</AlertDescription>
            </Alert>
          )}

          {/* Submit Button */}
          <Button type="submit" className="w-full" disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Generating Digital ID...
              </>
            ) : (
              <>
                <CreditCard className="h-4 w-4 mr-2" />
                {getTranslation(language, "generateDigitalId")}
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
