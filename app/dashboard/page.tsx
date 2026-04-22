"use client"

import { useSafetyStore } from "@/lib/store"
import { Shield, Medal, MapPin, Navigation, Trophy, Zap, Map, WifiOff } from "lucide-react"
import Link from "next/link"

export default function GamifiedDashboard() {
  const { isVerified, activeDigitalId, safetyScore, dangerZoneAlert } = useSafetyStore()
  
  // Calculate Progress based on Safety Score (Base 1000)
  const scorePercentage = Math.min(100, Math.max(0, (safetyScore / 1000) * 100))

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
         
         {/* User Status Header */}
         <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl ${dangerZoneAlert ? 'bg-red-500/20' : 'bg-rose-500/5'}`}></div>
            
            <div className="flex items-center gap-6 z-10">
               <div className="relative">
                  <div className="w-20 h-20 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center text-3xl font-black text-slate-400 border-4 border-white dark:border-slate-900 shadow-lg">
                     T
                  </div>
                  {isVerified ? (
                     <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full shadow-md">Verified</div>
                  ) : (
                     <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full shadow-md">Pending</div>
                  )}
               </div>
               <div>
                  <h1 className="text-3xl font-black text-slate-900 dark:text-white">Welcome, {activeDigitalId?.touristName || 'Traveler'}</h1>
                  <div className="text-slate-500 font-medium mt-1 flex items-center gap-3">
                     <span>Level 4 Global Explorer</span>
                     <span className="flex items-center gap-1 text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md font-bold uppercase tracking-wider">
                        <WifiOff className="h-3 w-3 text-slate-400" /> Offline Sync 1m ago
                     </span>
                  </div>
               </div>
            </div>

            <div className="z-10 flex flex-col items-end gap-2 w-full md:w-auto">
               <div className={`bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl flex-1 md:flex-none border transition-colors ${dangerZoneAlert ? 'border-red-500 bg-red-50 dark:bg-red-900/30' : 'border-slate-100 dark:border-slate-700'}`}>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1 flex justify-between">
                     Safety Score
                  </div>
                  <div className={`text-4xl font-black flex items-center gap-2 ${dangerZoneAlert ? 'text-red-600' : 'text-emerald-500'}`}>
                     {safetyScore} <Zap className="h-6 w-6 fill-current"/>
                  </div>
               </div>
            </div>
         </div>

         {/* Gamification Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Achievement Card */}
            <div className={`rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group transition-colors ${dangerZoneAlert ? 'bg-gradient-to-br from-red-600 to-orange-600' : 'bg-gradient-to-br from-rose-500 to-purple-600'}`}>
               <Trophy className="absolute right-[-20px] bottom-[-20px] h-40 w-40 text-white/10 transform group-hover:scale-110 transition-transform" />
               <div className="relative z-10">
                  <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm border border-white/30 text-white font-bold text-xl">
                     A
                  </div>
                  <h3 className="text-2xl font-black mb-2">Street Smart</h3>
                  <p className="text-white/80 font-medium mb-6">
                     {dangerZoneAlert 
                        ? "Warning: Your score is dropping rapidly due to current geofence vectors."
                        : "You've successfully avoided known scam zones this month. Keeping the high score intact!"
                     }
                  </p>
                  <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
                     <div className="bg-white h-full rounded-full transition-all duration-500" style={{ width: `${scorePercentage}%` }}></div>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest mt-3 text-white/70">Metrics Synced</div>
               </div>
            </div>

            {/* Travel Stats (Trip Bounds) */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
               <div>
                  <div className="flex justify-between items-start mb-6">
                     <h3 className="text-xl font-bold text-slate-800 dark:text-white">Active Trip Bound</h3>
                     <MapPin className="h-5 w-5 text-blue-500" />
                  </div>
                  
                  {activeDigitalId ? (
                     <div className="space-y-4">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-xl">
                           <div className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-1">Target Region</div>
                           <div className="text-xl font-black text-slate-900 dark:text-white">{activeDigitalId.targetRegion}</div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                           <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg text-center font-bold text-slate-700 dark:text-slate-300">
                              <span className="block text-[10px] uppercase text-slate-400 mb-1 tracking-wider">Duration</span>
                              {activeDigitalId.durationBounds} Days
                           </div>
                           <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg text-center font-bold text-emerald-600">
                              <span className="block text-[10px] uppercase text-slate-400 mb-1 tracking-wider">Tracker</span>
                              Active
                           </div>
                        </div>
                     </div>
                  ) : (
                     <div className="flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl h-40">
                        <p className="text-slate-400 font-medium text-sm mb-2">No regional trip boundary established.</p>
                        <Link href="/digital-id" className="text-blue-500 font-bold text-sm">Create Trip ID</Link>
                     </div>
                  )}
               </div>
            </div>

            {/* Action Card: Map Link */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
               <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 {dangerZoneAlert ? 'bg-red-500/10 text-red-600' : 'bg-blue-500/10 text-blue-600'}`}>
                     <Map className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Tactical Threat Map</h3>
                  <p className="text-slate-500 font-medium text-sm">
                     Access real-time Leaflet tracking bounded automatically by your current declared trip parameters.
                  </p>
               </div>
               
               {isVerified ? (
                  <Link href="/safety-map" className={`mt-6 flex items-center justify-center gap-2 text-white py-3 rounded-xl font-bold text-sm transition-colors shadow-md active:scale-95 ${dangerZoneAlert ? 'bg-red-600 hover:bg-red-700 shadow-red-500/20 animate-pulse' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20'}`}>
                     <Navigation className="h-4 w-4" /> Initialize Live Radar
                  </Link>
               ) : (
                  <div className="mt-6 border-2 border-dashed border-orange-200 dark:border-orange-900 bg-orange-50 dark:bg-orange-950/30 rounded-xl p-4 text-center">
                     <Shield className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                     <p className="text-xs font-bold text-orange-600 dark:text-orange-400 tracking-wider uppercase mb-2">Access Restricted</p>
                     <Link href="/digital-id" className="text-sm font-bold text-slate-700 dark:text-slate-200 underline underline-offset-4 hover:text-slate-900 transition-colors">
                        Generate Digital ID to Unlock
                     </Link>
                  </div>
               )}
            </div>

         </div>

      </div>
    </div>
  )
}
