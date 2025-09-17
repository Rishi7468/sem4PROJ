"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { Shield, Mail, Lock, Chrome, CreditCard, FileText } from "lucide-react"

export default function LoginPage() {
  const { language } = useLanguage()
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    aadhaar: "",
    passport: "",
    name: "",
    nationality: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate authentication
    console.log("Auth attempt:", formData)
    // Redirect to dashboard
    window.location.href = "/"
  }

  const handleGoogleSignIn = () => {
    // Simulate Google OAuth
    console.log("Google sign-in initiated")
    window.location.href = "/"
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        backgroundImage:
          "url(/placeholder.svg?height=1080&width=1920&query=subtle%20tourist%20safety%20background%20with%20landmarks)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/20" />

      <Card className="w-full max-w-md relative z-10 backdrop-blur-sm bg-white/95">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-blue-600">SafeYatra</h1>
          </div>
          <CardTitle className="text-xl">
            {isLogin ? getTranslation(language, "login") : getTranslation(language, "signup")}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{getTranslation(language, "email")}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="pl-10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{getTranslation(language, "password")}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="pl-10"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            {!isLogin && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">{getTranslation(language, "touristName")}</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nationality">{getTranslation(language, "nationality")}</Label>
                  <Input
                    id="nationality"
                    type="text"
                    placeholder="Enter your nationality"
                    value={formData.nationality}
                    onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-4">
                  <Label className="text-sm font-medium">{getTranslation(language, "kyc_verification")}</Label>

                  <div className="space-y-2">
                    <Label htmlFor="aadhaar" className="text-sm">
                      {getTranslation(language, "aadhaar_number")}
                    </Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="aadhaar"
                        type="text"
                        placeholder="Enter Aadhaar number (optional)"
                        className="pl-10"
                        value={formData.aadhaar}
                        onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="text-center text-sm text-muted-foreground">OR</div>

                  <div className="space-y-2">
                    <Label htmlFor="passport" className="text-sm">
                      {getTranslation(language, "passport_number")}
                    </Label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="passport"
                        type="text"
                        placeholder="Enter passport number (optional)"
                        className="pl-10"
                        value={formData.passport}
                        onChange={(e) => setFormData({ ...formData, passport: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              {isLogin ? getTranslation(language, "login") : getTranslation(language, "signup")}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <Button type="button" variant="outline" className="w-full bg-transparent" onClick={handleGoogleSignIn}>
            <Chrome className="mr-2 h-4 w-4" />
            {getTranslation(language, "google_signin")}
          </Button>

          <div className="text-center">
            <Button
              type="button"
              variant="link"
              className="text-blue-600 hover:text-blue-700"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
