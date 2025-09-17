"use client"

import { useState, useEffect } from "react"
import type { Language, TranslationKey } from "@/lib/i18n"
import { getTranslation } from "@/lib/i18n"

export function useLanguage() {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const saved = localStorage.getItem("safeyatra-language") as Language
    if (saved) {
      setLanguage(saved)
    }
  }, [])

  const changeLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("safeyatra-language", lang)
  }

  const t = (key: TranslationKey, params?: Record<string, string | number>) => {
    let translation = getTranslation(language, key)

    // Handle interpolation for parameters like {{seconds}}
    if (params) {
      Object.entries(params).forEach(([paramKey, value]) => {
        translation = translation.replace(`{{${paramKey}}}`, String(value))
      })
    }

    return translation
  }

  return { language, changeLanguage, t }
}
