import { create } from 'zustand'

interface Location {
  lat: number
  lng: number
}

interface SafetyState {
  userLocation: Location | null
  sosStatus: "idle" | "sending" | "active" | "resolved"
  isAuthenticated: boolean
  isVerified: boolean // RBAC Digital ID Lock
  isGhostMode: boolean // Privacy Toggle
  activeDigitalId: any | null // Persists ID indefinitely across tabs
  safetyScore: number // Dynamically shifts based on Haversine distance
  dangerZoneAlert: string | null // Aggressive UI interceptor string

  setUserLocation: (loc: { lat: number; lng: number }) => void
  setSosStatus: (status: "idle" | "sending" | "active" | "resolved") => void
  setLiveSessionId: (id: string | null) => void
  login: () => void
  logout: () => void
  verify: () => void
  setGhostMode: (val: boolean) => void
  setActiveDigitalId: (id: any) => void
  updateSafetyMetrics: (score: number, alert: string | null) => void
}

export const useSafetyStore = create<SafetyState>((set) => ({
  userLocation: null,
  sosStatus: "idle",
  liveSessionId: null,
  isAuthenticated: false, // Default locked out
  isVerified: false, // Must generate Digital ID first
  isGhostMode: false,
  activeDigitalId: null,
  safetyScore: 940, // Base resting score
  dangerZoneAlert: null,

  setUserLocation: (loc) => set({ userLocation: loc }),
  setSosStatus: (status) => set({ sosStatus: status }),
  setLiveSessionId: (id) => set({ liveSessionId: id }),
  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false, isVerified: false, activeDigitalId: null }),
  verify: () => set({ isVerified: true }),
  setGhostMode: (val) => set({ isGhostMode: val }),
  setActiveDigitalId: (id) => set({ activeDigitalId: id }),
  updateSafetyMetrics: (score, alert) => set({ safetyScore: score, dangerZoneAlert: alert })
}))
