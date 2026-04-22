import Link from "next/link"
import { Compass, ShieldCheck, Map, Users } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Vibrant Gradient Background simulating a sunset / tourism aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-rose-500 to-purple-600 opacity-90 z-0"></div>
        <div className="absolute inset-0 bg-black/10 z-0"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md mb-8 border border-white/30 text-sm font-semibold tracking-wider uppercase">
             <ShieldCheck className="h-4 w-4" /> Secure Travel Ecosystem
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
            Explore Without <br className="hidden md:block"/> Boundaries.
          </h1>
          <p className="text-lg md:text-2xl text-rose-50 font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
            The ultimate digital safety companion linking you to local authorities, safe zones, and vibrant tourist communities in real-time.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Link href="/auth" className="w-full sm:w-auto px-8 py-4 bg-white text-rose-600 font-black rounded-full shadow-xl hover:scale-105 transition-transform flex items-center justify-center gap-2 active:scale-95">
               Start Your Journey
               <Compass className="h-5 w-5" />
             </Link>
             <Link href="/authorities" className="w-full sm:w-auto px-8 py-4 bg-black/30 backdrop-blur-md text-white border border-white/20 font-bold rounded-full hover:bg-black/40 transition-colors flex items-center justify-center gap-2">
               Authority Portal
             </Link>
          </div>
        </div>
        
        {/* Aesthetic slope */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto text-white fill-current" preserveAspectRatio="none">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight mb-4">Everything You Need.</h2>
            <p className="text-slate-500 font-medium text-lg">Designed explicitly for global tourists demanding rigorous security.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100 hover:-translate-y-2 transition-transform">
               <div className="w-14 h-14 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-6 shadow-lg shadow-orange-500/30">
                  <ShieldCheck className="h-7 w-7" />
               </div>
               <h3 className="text-xl font-bold mb-3 text-slate-800">Digital Passport ID</h3>
               <p className="text-slate-600 leading-relaxed">
                 Generate an encrypted, verifiable QR-code connected instantly to the national security database for seamless checkpoints.
               </p>
            </div>
            
            <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100 hover:-translate-y-2 transition-transform">
               <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-6 shadow-lg shadow-blue-600/30">
                  <Map className="h-7 w-7" />
               </div>
               <h3 className="text-xl font-bold mb-3 text-slate-800">Live Heatmaps</h3>
               <p className="text-slate-600 leading-relaxed">
                 Navigate cities intelligently using our real-time geospatial Leaflet map, tracking exact danger vectors instantly.
               </p>
            </div>

            <div className="bg-emerald-50 rounded-3xl p-8 border border-emerald-100 hover:-translate-y-2 transition-transform">
               <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30">
                  <Users className="h-7 w-7" />
               </div>
               <h3 className="text-xl font-bold mb-3 text-slate-800">Community Hub</h3>
               <p className="text-slate-600 leading-relaxed">
                 Read reviews, avoid scams, and leverage crowd-sourced intelligence directly mapped onto your global journey.
               </p>
            </div>
         </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight mb-4">How Safe Yatra Works.</h2>
               <p className="text-slate-500 font-medium text-lg">A frictionless journey from arrival to departure.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               <div className="text-center relative">
                  <div className="w-16 h-16 mx-auto bg-white border-2 border-rose-500 text-rose-500 rounded-full flex items-center justify-center font-black text-2xl mb-4 shadow-md z-10 relative">1</div>
                  <h4 className="font-bold text-slate-800 text-lg mb-2">Register</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Create your account using basic passport and emergency contact telemetry.</p>
               </div>
               <div className="text-center relative">
                  <div className="w-16 h-16 mx-auto bg-white border-2 border-rose-500 text-rose-500 rounded-full flex items-center justify-center font-black text-2xl mb-4 shadow-md z-10 relative">2</div>
                  <h4 className="font-bold text-slate-800 text-lg mb-2">Secure ID</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Automatically generate a localized Digital Passport QR code.</p>
               </div>
               <div className="text-center relative">
                  <div className="w-16 h-16 mx-auto bg-white border-2 border-rose-500 text-rose-500 rounded-full flex items-center justify-center font-black text-2xl mb-4 shadow-md z-10 relative">3</div>
                  <h4 className="font-bold text-slate-800 text-lg mb-2">Navigate</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Access the Live Threat Map to see dynamic green/orange security bounds.</p>
               </div>
               <div className="text-center relative">
                  <div className="w-16 h-16 mx-auto bg-white border-2 border-rose-500 text-rose-500 rounded-full flex items-center justify-center font-black text-2xl mb-4 shadow-md z-10 relative">4</div>
                  <h4 className="font-bold text-slate-800 text-lg mb-2">Alert</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Trigger the primary SOS beacon to deploy rapid response authorities.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 text-center text-slate-400 border-t-4 border-rose-500">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 font-black text-white text-xl">
               <ShieldCheck className="h-6 w-6 text-rose-500" /> Safe Yatra
            </div>
            <p className="text-sm font-medium">© 2026 Global Tourist Security Division. All rights reserved.</p>
            <div className="flex gap-4">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
         </div>
      </footer>
      
    </div>
  )
}
