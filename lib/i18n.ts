export const languages = {
  en: "English",
}

export const translations = {
  en: {
    appName: "SafeYatra",
    tagline: "Your Global Tourist Safety Companion",
    dashboard: "Dashboard",
    digitalId: "Digital ID",
    safetyMap: "Safety Map",
    emergency: "Emergency",
    authorities: "Authorities",
    safetyScore: "Safety Score",
    generateId: "Generate Digital ID",
    sosButton: "SOS Emergency",
    currentLocation: "Current Location",
    safeZone: "Safe Zone",
    unsafeZone: "Unsafe Zone",
    alertLowScore: "Safety Alert: Your current safety score is below 700. Please be cautious.",
    emergencyActivated: "Emergency Alert Activated",
    emergencyMessage: "Your emergency alert has been sent to local authorities and emergency contacts.",
    touristName: "Tourist Name",
    nationality: "Nationality",
    passportNumber: "Passport Number",
    emergencyContact: "Emergency Contact",
    generateDigitalId: "Generate Digital ID",
    downloadId: "Download ID Card",
    anomalyDetected: "Anomaly Detected",
    inactivityAlert: "Inactivity detected for over 2 hours. Are you safe?",
    deviationAlert: "Route deviation detected. You have moved away from planned route.",
    language: "Language",
    safetyCheck: "Safety Check",
    safetyReminder: "Are you safe? Please confirm your current status.",
    scamAlert: "Scam Risk Alert",
    scamWarning: "Be cautious — this area is known for tourist scams.",
    emergencyAlertSent: "Emergency Alert Sent!",
    sosActivated: "SOS ACTIVATED - Emergency services notified",
  }
}

export type Language = keyof typeof languages
export type TranslationKey = keyof typeof translations.en

export function getTranslation(lang: Language, key: TranslationKey): string {
  return translations[lang]?.[key] || translations.en[key]
}
