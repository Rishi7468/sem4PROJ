"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet-defaulticon-compatibility"
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css"
import { fetchActiveIncidents, resolveIncident } from "@/app/actions/authorities"
import { Button } from "@/components/ui/button"

function AutoFly({ incidents }: { incidents: any[] }) {
  const map = useMap()
  useEffect(() => {
    if (incidents.length > 0) {
      const latest = incidents[0]
      map.setView([latest.lat, latest.lng], 14, { animate: true, duration: 1 })
    }
  }, [incidents, map])
  return null
}

export default function AuthorityMap() {
  const [incidents, setIncidents] = useState<any[]>([])

  useEffect(() => {
    // Initial fetch
    fetchActiveIncidents().then(res => res.success && setIncidents(res.incidents))

    // Pull every 5 seconds securely
    const interval = setInterval(async () => {
      const res = await fetchActiveIncidents()
      if (res.success) setIncidents(res.incidents)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const handleResolve = async (id: string) => {
    await resolveIncident(id)
    setIncidents(prev => prev.filter(i => i.id !== id))
  }

  return (
    <div className="h-full w-full rounded-xl overflow-hidden relative z-0 border-2 shadow-sm border-muted">
      <MapContainer 
        center={[28.6139, 77.209]} // New Delhi
        zoom={12} 
        scrollWheelZoom={true} 
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <AutoFly incidents={incidents} />
        
        {incidents.map((incident) => (
          <Marker key={incident.id} position={[incident.lat, incident.lng]}>
            <Popup>
              <div className="flex flex-col gap-2 p-1">
                <span className="text-red-600 font-bold uppercase animate-pulse">🚨 EMERGENCY SOS</span>
                <p className="text-xs text-muted-foreground">{new Date(incident.createdAt).toLocaleTimeString()}</p>
                <p className="text-xs font-mono">{incident.lat.toFixed(4)}, {incident.lng.toFixed(4)}</p>
                <Button size="sm" variant="destructive" className="mt-2 text-xs h-7" onClick={() => handleResolve(incident.id)}>
                  Resolve & Dispatch
                </Button>
              </div>
            </Popup>
          </Marker>
        ))}

      </MapContainer>
      
      {/* HUD Layer */}
      <div className="absolute top-4 right-4 z-[400] bg-background/90 backdrop-blur-sm p-3 rounded-lg shadow border border-border pointer-events-none">
         <h3 className="font-bold text-sm">Active Alerts</h3>
         <p className="text-2xl font-black text-red-600 mt-1 flex items-center gap-2">
            {incidents.length}
            {incidents.length > 0 && <span className="flex h-3 w-3 relative"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span></span>}
         </p>
      </div>
    </div>
  )
}
