"use client"

import { useState, useEffect } from "react"
import { MapPin, Star, MessageSquareQuote, ShieldAlert, ShieldCheck, Plus, Sparkles, Network, Users } from "lucide-react"
import { fetchCommunityReviews, submitReview } from "@/app/actions/community"


export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<"insights" | "factions">("insights")
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isSubmitOpen, setIsSubmitOpen] = useState(false)
  const [newReview, setNewReview] = useState({ loc: "India Gate", rating: 5, txt: "", lat: 28.6129, lng: 77.2295 })

  useEffect(() => {
    load()
  }, [])

  const load = () => {
    fetchCommunityReviews().then(res => {
       // Demo trigger: if empty, we could seed, but let's just show it
       if (res.success) setReviews(res.reviews)
       setLoading(false)
    })
  }

  const handlePost = async () => {
     if(!newReview.txt) return
     await submitReview({
        location: newReview.loc,
        lat: newReview.lat,
        lng: newReview.lng,
        rating: newReview.rating,
        review: newReview.txt
     })
     setIsSubmitOpen(false)
     setLoading(true)
     load()
  }

  // Pre-configured mock locations for Hackathon aesthetics
  const seedLocations = [
     { loc: "India Gate Area", lat: 28.6129, lng: 77.2295, type: 'safe' },
     { loc: "Connaught Place", lat: 28.6304, lng: 77.2177, type: 'safe' },
     { loc: "Paharganj Alleyways", lat: 28.6433, lng: 77.2119, type: 'danger' }
  ]

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 px-4 py-8 md:p-8 font-sans">
      
      <div className="max-w-6xl mx-auto">
         {/* Page Header */}
         <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
               <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                  <MessageSquareQuote className="h-8 w-8 text-blue-500" />
                  Traveler Insights
               </h1>
               <p className="text-slate-500 font-medium mt-2 max-w-2xl text-lg">
                  Crowd-sourced safety reviews from verified digital ID holders. Avoid scams, find safe zones, and explore smarter.
               </p>
            </div>
            
            <button 
               onClick={() => setIsSubmitOpen(!isSubmitOpen)}
               className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-blue-600/30 transition-transform active:scale-95 flex items-center gap-2 whitespace-nowrap"
            >
               <Plus className="h-5 w-5" /> Drop a Pin Review
            </button>
         </div>

         {/* Tab Switcher */}
         <div className="flex bg-slate-200/50 dark:bg-slate-900/50 p-1.5 rounded-2xl mb-8 max-w-sm mx-auto md:mx-0">
            <button 
               onClick={() => setActiveTab("insights")}
               className={`flex-1 py-2.5 px-4 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === "insights" ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"}`}
            >
               <Sparkles className="h-4 w-4" /> Safety Feed
            </button>
            <button 
               onClick={() => setActiveTab("factions")}
               className={`flex-1 py-2.5 px-4 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 ${activeTab === "factions" ? "bg-white dark:bg-slate-800 text-rose-600 shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"}`}
            >
               <Network className="h-4 w-4" /> Travel Factions
            </button>
         </div>

         {/* Submission Modal Hook */}
         {isSubmitOpen && (
            <div className="bg-white dark:bg-slate-900 border-2 border-blue-500 rounded-3xl p-6 md:p-8 shadow-xl mb-10 overflow-hidden relative">
               <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
               <h3 className="text-xl font-black mb-6 flex items-center gap-2"><Sparkles className="h-5 w-5 text-blue-500"/> Contribute to Global Safety</h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                     <label className="text-xs font-bold uppercase text-slate-500 mb-2 block">Select Area</label>
                     <select 
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                        onChange={(e) => {
                           const target = seedLocations.find(l => l.loc === e.target.value)
                           if(target) setNewReview({...newReview, loc: target.loc, lat: target.lat, lng: target.lng, rating: target.type === 'safe' ? 5 : 1})
                        }}
                     >
                        {seedLocations.map(l => <option key={l.loc} value={l.loc}>{l.loc}</option>)}
                     </select>
                  </div>
                  <div>
                     <label className="text-xs font-bold uppercase text-slate-500 mb-2 block">Safety Rating (1-5)</label>
                     <div className="flex gap-2 p-1">
                        {[1,2,3,4,5].map(v => (
                           <button 
                              key={v}
                              onClick={() => setNewReview({...newReview, rating: v})}
                              className={`h-10 w-10 rounded-xl flex items-center justify-center font-bold text-lg transition-colors ${newReview.rating >= v ? (newReview.rating >= 4 ? 'bg-emerald-500 text-white' : newReview.rating <= 2 ? 'bg-orange-500 text-white' : 'bg-blue-500 text-white') : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}
                           >
                              ★
                           </button>
                        ))}
                     </div>
                  </div>
               </div>

               <div className="mb-6">
                  <label className="text-xs font-bold uppercase text-slate-500 mb-2 block">Field Report</label>
                  <textarea 
                     rows={3} 
                     placeholder="Share your exact experience in this zone..."
                     value={newReview.txt}
                     onChange={(e) => setNewReview({...newReview, txt: e.target.value})}
                     className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 min-h-[100px] font-medium resize-none focus:ring-2 focus:ring-blue-500 outline-none"
                  ></textarea>
               </div>

               <div className="flex justify-end gap-3">
                  <button onClick={() => setIsSubmitOpen(false)} className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">Cancel</button>
                  <button onClick={handlePost} className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl shadow-md hover:scale-105 transition-transform">Transmit to Database</button>
               </div>
            </div>
         )}

         {activeTab === "insights" ? (
            <>
               {/* Stats Row */}
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
                     <div className="text-3xl font-black text-slate-800 dark:text-white">{reviews.length}</div>
                     <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-1">Verified Logs</div>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl shadow-sm">
                     <div className="text-3xl font-black text-emerald-600 flex items-center gap-2"><ShieldCheck className="h-6 w-6"/> {reviews.filter(r => r.rating >= 4).length}</div>
                     <div className="text-xs font-bold text-emerald-500 uppercase tracking-wider mt-1">Safe Zones Marked</div>
                  </div>
                  <div className="bg-orange-50 border border-orange-100 p-5 rounded-2xl shadow-sm">
                     <div className="text-3xl font-black text-orange-600 flex items-center gap-2"><ShieldAlert className="h-6 w-6"/> {reviews.filter(r => r.rating <= 2).length}</div>
                     <div className="text-xs font-bold text-orange-500 uppercase tracking-wider mt-1">Hazards Identified</div>
                  </div>
               </div>

               {/* Masonry Grid */}
               {loading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {[1,2,3,4,5,6].map(i => <div key={i} className="h-48 w-full rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />)}
                  </div>
               ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {reviews.map(review => (
                        <div key={review.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                           
                           {/* Rating Color Indicator line */}
                           <div className={`absolute top-0 left-0 right-0 h-1.5 ${review.rating >= 4 ? 'bg-emerald-500' : review.rating <= 2 ? 'bg-orange-500' : 'bg-blue-500'}`}></div>

                           <div className="flex justify-between items-start mb-4">
                              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
                                 <MapPin className="h-3.5 w-3.5 text-slate-500" />
                                 <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{review.location}</span>
                              </div>
                              <div className="flex gap-0.5">
                                 {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`h-4 w-4 ${i < review.rating ? (review.rating >= 4 ? 'fill-emerald-500 text-emerald-500' : review.rating <= 2 ? 'fill-orange-500 text-orange-500' : 'fill-blue-500 text-blue-500') : 'text-slate-200 dark:text-slate-700'}`} />
                                 ))}
                              </div>
                           </div>
                           
                           <p className="text-slate-700 dark:text-slate-300 font-medium italic mb-6 text-sm leading-relaxed">
                              "{review.review}"
                           </p>

                           <div className="flex justify-between items-center text-xs font-semibold text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
                              <span>Tourist Identity Verified</span>
                              <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                           </div>
                        </div>
                     ))}
                     
                     {/* Fixed Seed Data (If DB is empty for demo) */}
                     {reviews.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                           <p className="text-slate-400 font-medium">Be the first to leave a safety review in this city!</p>
                        </div>
                     )}
                  </div>
               )}
            </>
         ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4">
               
               {/* Faction Cards */}
               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
                  <div className="flex justify-between items-start mb-4 relative z-10">
                     <div className="bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 p-3 rounded-2xl">
                        <Users className="h-6 w-6" />
                     </div>
                     <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold px-3 py-1 rounded-full">42 Members</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 relative z-10">Himalayan Solo Hikers</h3>
                  <p className="text-slate-500 text-sm font-medium mb-6 relative z-10">Connecting verified solo travelers navigating the northern high-altitude trails. Share weather conditions and local guides.</p>
                  <button className="w-full py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors relative z-10">Request Network Access</button>
               </div>

               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl"></div>
                  <div className="flex justify-between items-start mb-4 relative z-10">
                     <div className="bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 p-3 rounded-2xl">
                        <Users className="h-6 w-6" />
                     </div>
                     <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold px-3 py-1 rounded-full">128 Members</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 relative z-10">Goa Digital Nomads</h3>
                  <p className="text-slate-500 text-sm font-medium mb-6 relative z-10">A fast-moving faction tracking scam-free cafes, verified hostels, and safe party zones along the western coast.</p>
                  <button className="w-full py-3 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 font-bold rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors relative z-10">Request Network Access</button>
               </div>

               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
                  <div className="flex justify-between items-start mb-4 relative z-10">
                     <div className="bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 p-3 rounded-2xl">
                        <Users className="h-6 w-6" />
                     </div>
                     <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold px-3 py-1 rounded-full">14 Members</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 relative z-10">Rajasthan Heritage Fleet</h3>
                  <p className="text-slate-500 text-sm font-medium mb-6 relative z-10">Coordinating verified transport and avoiding touts within the desert palaces. Invite-only for verified passports.</p>
                  <button className="w-full py-3 bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold rounded-xl cursor-not-allowed transition-colors relative z-10">Network Currently Full</button>
               </div>

            </div>
         )}
      </div>
    </div>
  )
}
