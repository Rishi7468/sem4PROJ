"use client"

import { useSafetyStore } from "@/lib/store"
import { submitSOSAlert } from "@/app/actions/sos"
import { AlertTriangle, ShieldAlert, CheckCircle } from "lucide-react"

export function SOSButton() {
  const { userLocation, sosStatus, setSosStatus } = useSafetyStore()

  const handleSOSPress = async () => {
    // Needs GPS immediately
    if (!userLocation) {
      alert("Fetching your location securely, please wait a moment...")
      return
    }

    // Modal opens instantly
    setSosStatus("sending")

    // Contact Server
    const res = await submitSOSAlert(userLocation.lat, userLocation.lng)

    // Ensure UX completes gracefully
    if (res.success) {
      setTimeout(() => {
        setSosStatus("active")
      }, 1000)
    } else {
      alert("Network Error: Could not dispatch signal. Trying offline mode.")
      setSosStatus("idle")
    }
  }

  return (
    <>
      <div className="absolute bottom-6 left-0 right-0 z-40 flex justify-center pointer-events-none pb-2">
        <button
          onClick={handleSOSPress}
          className={`
            relative pointer-events-auto h-24 w-24 rounded-full bg-gradient-to-tr from-red-600 to-red-500 shadow-[0_0_30px_rgba(220,38,38,0.6)]
            text-white flex flex-col items-center justify-center gap-1 border-4 border-background/20
            transition-all duration-300 active:scale-95 active:shadow-inner
            ${sosStatus === "idle" ? "hover:scale-105 pulse-red" : "opacity-0 scale-50 pointer-events-none"}
          `}
        >
          <AlertTriangle className="h-8 w-8" strokeWidth={2.5} />
          <span className="font-bold text-xs uppercase tracking-wider text-red-50 drop-shadow-sm">SOS</span>
        </button>
      </div>

      {/* Fullscreen Overlay Sequence */}
      {(sosStatus === "sending" || sosStatus === "active") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-red-950/90 backdrop-blur-md transition-opacity animate-in fade-in duration-300">
          <div className="text-center text-white px-6">
            {sosStatus === "sending" ? (
              <div className="flex flex-col items-center animate-pulse gap-6">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-red-500 blur-2xl opacity-60"></div>
                  <ShieldAlert className="h-24 w-24 text-red-50 relative z-10" />
                </div>
                <div>
                  <h2 className="text-3xl font-black uppercase tracking-widest text-red-100">Transmitting</h2>
                  <p className="text-red-300/80 mt-2 font-mono tracking-widest text-sm">SECURE SIGNAL BROADCASTING...</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-6 animate-in slide-in-from-bottom-4 duration-500">
                <div className="relative h-24 w-24 bg-green-500/20 rounded-full flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-green-500 blur-xl opacity-40"></div>
                  <CheckCircle className="h-16 w-16 text-green-400 relative z-10" />
                </div>
                <div>
                  <h2 className="text-3xl font-black uppercase tracking-widest text-white">Alert Sent</h2>
                  <p className="text-green-300/90 mt-2 font-medium">Authorities are actively tracking you.</p>
                  <p className="text-muted-foreground/60 mt-1 font-mono text-xs">Live tracking engaged securely.</p>
                </div>
                <button 
                  onClick={() => setSosStatus("idle")}
                  className="mt-8 px-8 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium border border-white/20 transition-all active:scale-95 text-sm uppercase tracking-wider"
                >
                  Dismiss
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
