"use client"

import { useEffect } from "react"
import { useSafetyStore } from "@/lib/store"

export function LocationProvider() {
  const setUserLocation = useSafetyStore((state) => state.setUserLocation)

  useEffect(() => {
    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      // Get initial position
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude })
        },
        (error) => {
          console.error("Error retrieving initial location:", error)
        }
      )

      // Watch for movement to dynamically update LiveMap
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setUserLocation({ lat: position.coords.latitude, lng: position.coords.longitude })
        },
        (error) => console.error("Error watching location update:", error),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      )

      return () => navigator.geolocation.clearWatch(watchId)
    }
  }, [setUserLocation])

  return null
}
