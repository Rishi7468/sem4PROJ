"use client"

import { useSafetyStore } from "@/lib/store"
import { Shield, EyeOff, Trash2, Bell, Users, GlobeLock } from "lucide-react"

export default function SettingsPage() {
  const { isGhostMode, setGhostMode, isVerified } = useSafetyStore()

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
         
         <div className="mb-10">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
               <GlobeLock className="h-8 w-8 text-rose-500" /> Security & Privacy
            </h1>
            <p className="text-slate-500 font-medium mt-2">Manage your geospatial footprint and authority sharing configurations.</p>
         </div>

         {/* Privacy Settings Block */}
         <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-2 shadow-sm">
            
            <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-100 dark:border-slate-800">
               <div className="flex gap-4">
                  <div className={`mt-1 flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${isGhostMode ? 'bg-indigo-500/10 text-indigo-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                     <EyeOff className="h-6 w-6" />
                  </div>
                  <div>
                     <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Geospatial Ghost Mode</h3>
                     <p className="text-sm font-medium text-slate-500 max-w-lg leading-relaxed">
                        Suspend all live background GPS tracking. You will instantly vanish from the Authority Radar. Note: Triggering an active SOS will aggressively force this setting off to save your life.
                     </p>
                  </div>
               </div>
               
               {/* Toggle Button */}
               <button 
                  onClick={() => setGhostMode(!isGhostMode)}
                  className={`relative inline-flex h-8 w-16 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${isGhostMode ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
               >
                  <span className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isGhostMode ? 'translate-x-8' : 'translate-x-0'}`} />
               </button>
            </div>

            <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-100 dark:border-slate-800 opacity-50 pointer-events-none">
               <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-500">
                     <Users className="h-6 w-6" />
                  </div>
                  <div>
                     <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Emergency Contacts</h3>
                     <p className="text-sm font-medium text-slate-500 max-w-lg leading-relaxed">
                        Configure who gets pinged via SMS automatically during an SOS protocol.
                     </p>
                  </div>
               </div>
               <button className="px-6 py-2 bg-slate-200 text-slate-400 font-bold rounded-full">Manage</button>
            </div>

         </div>

         {/* Account Danger Zone */}
         <div className="mt-12 bg-white dark:bg-slate-900 rounded-3xl border border-red-200 dark:border-red-900/30 p-6 md:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-red-600 dark:text-red-500 mb-2">Danger Zone</h3>
            <p className="text-sm font-medium text-slate-500 mb-6">Irreversible actions regarding your generated digital tokens.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-6 bg-red-50 dark:bg-red-950/20 rounded-2xl border border-red-100 dark:border-red-900/50">
               <div className="flex items-center gap-3">
                  <Trash2 className="h-5 w-5 text-red-600" />
                  <span className="font-bold text-red-900 dark:text-red-400">Purge Digital Identity Array</span>
               </div>
               <button disabled className="px-6 py-2.5 bg-red-600/50 text-white font-bold rounded-xl cursor-not-allowed">Delete Account</button>
            </div>
         </div>

      </div>
    </div>
  )
}
