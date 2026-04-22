"use client"

import { MapWrapper } from "@/components/dynamic-map"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { Shield, ChevronLeft, Map, AlertTriangle, Key } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useSafetyStore } from "@/lib/store"

export default function SafetyMapPage() {
  const { isVerified } = useSafetyStore()
  const { language } = useLanguage()
  const [showSafeZones, setShowSafeZones] = useState(true)

  if (!isVerified) {
     return (
       <div className="min-h-[calc(100vh-4rem)] bg-slate-950 flex flex-col items-center justify-center p-4">
          <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-rose-500"></div>
             <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                <Key className="h-8 w-8 text-slate-400" />
             </div>
             <h2 className="text-2xl font-black text-white mb-2 tracking-tight">Security Clearance Required</h2>
             <p className="text-slate-400 font-medium text-sm leading-relaxed mb-8">
                Your account is currently <span className="text-orange-400 font-bold">Unverified</span>. Tactical telemetry and live threat tracking arrays are restricted to verified digital passport holders.
             </p>
             <Link href="/digital-id" className="block w-full bg-white text-slate-900 py-4 rounded-xl font-black shadow-md hover:bg-slate-100 transition-transform active:scale-95">
                Generate Secure Identity
             </Link>
          </div>
       </div>
     )
  }

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full overflow-hidden flex flex-col bg-background">
      
      {/* Top Floating Controls */}
      <div className="absolute top-4 left-4 right-4 z-[400] flex justify-between items-start pointer-events-none">
        
        {/* Back navigation */}
        <Link href="/" className="pointer-events-auto bg-white/90 backdrop-blur-md rounded-full shadow-sm border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 transition-colors">
           <ChevronLeft className="h-5 w-5" />
        </Link>
        
        {/* Simple Filters */}
        <div className="pointer-events-auto flex flex-col gap-2">
           <button 
             onClick={() => setShowSafeZones(!showSafeZones)}
             className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs tracking-wider shadow-sm border transition-colors ${showSafeZones ? 'bg-emerald-600 border-emerald-700 text-white' : 'bg-white border-slate-200 text-slate-600'}`}
           >
             <Shield className="h-3.5 w-3.5" /> 
             Safe Zones
           </button>
           <button 
             className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs tracking-wider shadow-sm border bg-white border-slate-200 text-slate-400 cursor-not-allowed"
             disabled
           >
             <AlertTriangle className="h-3.5 w-3.5 text-slate-300" /> 
             Hazards (Off)
           </button>
        </div>

      </div>

      {/* Map Layer */}
      <div className="h-full w-full z-0 relative">
        <MapWrapper />
        
        {/* Aesthetic Overlay Gradient for depth */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/80 to-transparent pointer-events-none z-[300]"></div>
      </div>
      
      {/* Legend */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[400] bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-slate-200 flex gap-6 items-center">
         <div className="flex items-center gap-2">
            <span className="text-xl">📍</span> <span className="text-xs font-bold text-slate-700 uppercase">You</span>
         </div>
         <div className="w-px h-6 bg-slate-200"></div>
         <div className="flex items-center gap-2">
            <span className="text-xl">🚨</span> <span className="text-xs font-bold text-red-600 uppercase">SOS</span>
         </div>
      </div>
      
    </div>
  )
}
