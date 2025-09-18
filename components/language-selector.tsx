"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { languages } from "@/lib/i18n"
import { useLanguage } from "@/hooks/use-language"
import { Globe } from "lucide-react"

export function LanguageSelector() {
  const { language, changeLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-[#E2E8F0]" />
      <Select value={language} onValueChange={changeLanguage}>
        <SelectTrigger className="w-32 border-[#475569] text-[#E2E8F0] bg-transparent hover:bg-[#475569]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-[#1E293B] border-[#475569]">
          {Object.entries(languages).map(([code, name]) => (
            <SelectItem key={code} value={code} className="text-[#E2E8F0] hover:bg-[#475569] focus:bg-[#475569]">
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
