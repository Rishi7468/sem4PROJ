"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Mic, Volume2, MicOff, VolumeX } from "lucide-react"
import { useLanguage } from "@/hooks/use-language"

interface AccessibilityFeaturesProps {
  onVoiceInput?: (text: string) => void
}

export function AccessibilityFeatures({ onVoiceInput }: AccessibilityFeaturesProps) {
  const [isListening, setIsListening] = useState(false)
  const [isTTSEnabled, setIsTTSEnabled] = useState(true)
  const { t } = useLanguage()

  // Text-to-Speech function
  const speak = (text: string) => {
    if (!isTTSEnabled || !window.speechSynthesis) return

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = "en-US" // Can be dynamic based on current language
    window.speechSynthesis.speak(utterance)
  }

  // Speech-to-Text function
  const startListening = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert(t("speech_not_supported"))
      return
    }

    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "en-US"

    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      onVoiceInput?.(transcript)
      setIsListening(false)
    }

    recognition.onerror = () => {
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  // Announce important alerts via TTS
  useEffect(() => {
    const handleAlert = (event: CustomEvent) => {
      if (event.detail.message) {
        speak(event.detail.message)
      }
    }

    window.addEventListener("safety-alert", handleAlert as EventListener)
    return () => window.removeEventListener("safety-alert", handleAlert as EventListener)
  }, [isTTSEnabled])

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2">
      <Button
        onClick={startListening}
        disabled={isListening}
        className={`
          w-12 h-12 rounded-full shadow-lg
          ${isListening ? "bg-red-600 hover:bg-red-700 animate-pulse" : "bg-blue-600 hover:bg-blue-700"}
          text-white
        `}
        title={t("voice_input")}
      >
        {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
      </Button>

      <Button
        onClick={() => setIsTTSEnabled(!isTTSEnabled)}
        className={`
          w-12 h-12 rounded-full shadow-lg
          ${isTTSEnabled ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-600 hover:bg-gray-700"}
          text-white
        `}
        title={t("toggle_tts")}
      >
        {isTTSEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </Button>
    </div>
  )
}
