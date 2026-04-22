"use client"

import { useState, useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap, CircleMarker } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet-defaulticon-compatibility"
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css"
import { useSafetyStore } from "@/lib/store"

// Leaflet inner component to auto-center when location changes
function MapCenterUpdater({ center }: { center: [number, number] | null }) {
  const map = useMap()
  useEffect(() => {
    if (center) {
      map.setView(center, 15) // Dynamic zoom on user coordinates
    }
  }, [center, map])
  return null
}

// Haversine formula to mathematically evaluate physical intersect vectors
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function LiveMap() {
  const { userLocation, sosStatus, updateSafetyMetrics, dangerZoneAlert } = useSafetyStore()
  const [insights, setInsights] = useState<any[]>([])

  useEffect(() => {
     import("@/app/actions/community").then(({ fetchCommunityReviews }) => {
        fetchCommunityReviews().then(res => {
           if (res.success) setInsights(res.reviews)
        })
     })
  }, [])

  // Continuous Threat Intercept Hook
  useEffect(() => {
     if (userLocation && insights.length > 0) {
        let inDanger = false;
        let lowestRating = 5;
        let alertContext = null;

        insights.forEach(post => {
           if (post.rating <= 2) {
              const dist = getDistanceFromLatLonInKm(userLocation.lat, userLocation.lng, post.lat, post.lng);
              // 1 km bounding intercept radius for scam/danger zones
              if (dist <= 1.0) {
                 inDanger = true;
                 lowestRating = Math.min(lowestRating, post.rating);
                 alertContext = "WARNING: You have physically entered a crowdsourced Scam/Danger Vector!";
              }
           }
        })

        if (inDanger) {
           updateSafetyMetrics(150, alertContext); // Plummet score
        } else {
           updateSafetyMetrics(940, null); // Clear interceptor
        }
     }
  }, [userLocation, insights])
  
  // Default to New Delhi if location not yet fetched
  const defaultCenter: [number, number] = [28.6139, 77.209]
  const centerPosition = userLocation ? [userLocation.lat, userLocation.lng] as [number, number] : defaultCenter

  return (
    <div className="h-full w-full rounded-xl overflow-hidden relative z-0 border-2 shadow-sm border-muted">
      
      {/* Aggressive HUD Overlay for Threat Interceptor */}
      {dangerZoneAlert && (
         <div className="absolute top-4 left-4 right-4 z-[1000] bg-orange-600/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border-2 border-orange-300 animate-in slide-in-from-top-4 flex items-center justify-between">
            <div className="flex items-center gap-4 text-white">
               <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center font-black animate-pulse">!</div>
               <div>
                  <h3 className="font-bold text-lg uppercase tracking-wider">Geofence Subverted</h3>
                  <p className="text-sm font-medium text-orange-100">{dangerZoneAlert}</p>
               </div>
            </div>
         </div>
      )}

      <MapContainer 
        center={centerPosition} 
        zoom={13} 
        scrollWheelZoom={true} 
        style={{ height: "100%", width: "100%", zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]}>
            <Popup>
              <div className="text-center font-bold px-2">
                {sosStatus === "active" ? (
                  <span className="text-red-600">🚨 SOS ACTIVE 🚨</span>
                ) : (
                  <span className="text-blue-600">📍 You are here</span>
                )}
              </div>
            </Popup>
          </Marker>
        )}

        {/* Dynamic Aggregation Overlay: Crowdsourced Heatmaps generated from Tourist reviews */}
        {insights.map(post => (
           <CircleMarker 
              key={post.id}
              center={[post.lat, post.lng]} 
              radius={post.rating <= 2 ? 30 : 20}
              pathOptions={{
                 color: post.rating >= 4 ? '#10b981' : post.rating <= 2 ? '#f97316' : '#3b82f6',
                 fillColor: post.rating >= 4 ? '#10b981' : post.rating <= 2 ? '#f97316' : '#3b82f6',
                 fillOpacity: 0.3,
                 weight: 2
              }}
           >
              <Popup>
                 <div className="text-center w-40">
                    <div className="font-bold text-xs uppercase tracking-widest text-slate-500 mb-1">Traveler Log</div>
                    <p className="italic text-sm text-slate-800">"{post.review}"</p>
                    <div className="mt-2 flex gap-1 justify-center">{[...Array(post.rating)].map((_,i) => <span key={i} className="text-orange-500 text-xs">★</span>)}</div>
                 </div>
              </Popup>
           </CircleMarker>
        ))}

        <MapCenterUpdater center={userLocation ? [userLocation.lat, userLocation.lng] : null} />
      </MapContainer>
    </div>
  )
}
