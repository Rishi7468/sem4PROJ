"use client"

import { AuthorityMapWrapper } from "@/components/dynamic-authority-map"
import { useLanguage } from "@/hooks/use-language"
import { getTranslation } from "@/lib/i18n"
import { ShieldAlert, MapPin, Search } from "lucide-react"

export default function AuthoritiesTacticalDash() {
  const { language } = useLanguage()

  // MOCK LEFt PANEL DATA FOR DEMO AESTHETIC - The map strictly polls the real SQLite data
  const localDatalogs = [
     { id: 1, loc: "Connaught Place", time: "Just now", status: "Critical" },
     { id: 2, loc: "India Gate", time: "5 min ago", status: "Dispatching" }
  ]

  return (
    <div className="h-screen w-full bg-slate-950 flex flex-col md:flex-row overflow-hidden font-sans">
      
      {/* LEFT PANEL: 25% Alert Ledger - DEMO MODE */}
      <div className="w-full md:w-1/4 h-[30%] md:h-full bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col flex-shrink-0 z-[500] shadow-xl">
         
         {/* Strategic Header */}
         <div className="p-6 border-b border-slate-800 bg-black/20">
            <h1 className="text-xl font-black text-white flex items-center gap-3 tracking-wider uppercase">
               <ShieldAlert className="h-6 w-6 text-red-500" />
               Command
            </h1>
            <p className="text-[10px] text-slate-400 mt-2 font-mono tracking-widest uppercase">
               Live Incident Telemetry
            </p>
         </div>

         {/* Alert List */}
         <div className="flex-1 overflow-y-auto hidden-scrollbar p-4 space-y-3">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
               Active Ping Feed
            </div>
            
            {/* The actual map handles the real incoming connections, this is the visual side panel representation designed strictly for aesthetics */}
            {localDatalogs.map(log => (
               <div key={log.id} className="bg-slate-800/50 hover:bg-slate-800 transition-colors border border-slate-700/50 rounded-xl p-4 cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                     <span className="text-red-400 font-black text-xs uppercase tracking-wider group-hover:text-red-300">SOS Signal</span>
                     <span className="text-slate-500 text-[10px] font-mono">{log.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white font-medium text-sm">
                     <MapPin className="h-4 w-4 text-slate-400" /> {log.loc}
                  </div>
               </div>
            ))}
         </div>

         {/* Footer Tool */}
         <div className="p-4 border-t border-slate-800 bg-slate-900/50">
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
               <input 
                  type="text" 
                  placeholder="Query Location Code..." 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-9 pr-4 text-xs font-mono text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
               />
            </div>
         </div>
      </div>

      {/* RIGHT PANEL: 75% Tactical Map */}
      <div className="flex-1 h-[70%] md:h-full relative z-0 bg-black">
         
         {/* Top HUD */}
         <div className="absolute top-6 left-6 z-[400] flex gap-3 pointer-events-none">
            <div className="bg-black/40 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-lg font-mono text-xs shadow-lg">
               SYS.STATUS: <span className="text-emerald-400 font-bold ml-1">ONLINE</span>
            </div>
            <div className="bg-black/40 backdrop-blur-md border border-white/10 text-white px-4 py-2 rounded-lg font-mono text-xs shadow-lg flex items-center gap-2">
               DB.SYNC: <span className="flex h-2 w-2 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>
            </div>
         </div>

         {/* Leaflet Dynamic Wrapper */}
         <AuthorityMapWrapper />
      </div>

    </div>
  )
}
