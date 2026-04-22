"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Compass, Mail, Lock, LogIn, ArrowRight, User, Hash, Phone } from "lucide-react"
import { useState } from "react"
import { useSafetyStore } from "@/lib/store"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showGoogleAuth, setShowGoogleAuth] = useState(false)
  const router = useRouter()
  const { login } = useSafetyStore()

  // MOCK SUBMIT HANDLER - Immediately logs the user in and pushes them to Digital ID generation for the Demo
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    login()
    router.push("/digital-id")
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center p-4 relative">
      
      {/* MOCK GOOGLE AUTH POPUP */}
      {showGoogleAuth && (
         <div className="fixed inset-0 z-[600] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
            <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
               <div className="p-6 text-center border-b border-slate-100">
                  <div className="flex justify-center mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-8 w-8">
                        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
                        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
                        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.519-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
                        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
                     </svg>
                  </div>
                  <h2 className="text-xl font-medium text-slate-900 mb-1">Choose an account</h2>
                  <p className="text-sm text-slate-600">to continue to Safe Yatra Network</p>
               </div>
               <div className="p-2">
                  <button onClick={handleAuth} className="w-full flex items-center gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-colors">
                     <div className="h-10 w-10 bg-rose-600 text-white rounded-full flex items-center justify-center font-bold text-lg">T</div>
                     <div className="text-left">
                        <div className="font-bold text-slate-900 text-sm">Tourist Account</div>
                        <div className="text-xs text-slate-500">tourist@example.com</div>
                     </div>
                  </button>
                  <button onClick={() => setShowGoogleAuth(false)} className="w-full flex items-center gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-colors mt-1 border-t border-slate-100">
                     <div className="text-left">
                        <div className="font-bold text-slate-700 text-sm pl-2">Cancel Authorization</div>
                     </div>
                  </button>
               </div>
            </div>
         </div>
      )}

      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-8 sm:p-10 relative overflow-hidden transition-all">
        
        {/* Aesthetic background blob */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-rose-500/10 dark:bg-rose-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center mb-8 relative z-10">
          <div className="w-16 h-16 bg-rose-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-rose-500/20 transform -rotate-6">
             <Compass className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
             {isLogin ? "Welcome Back" : "Start Journey"}
          </h1>
          <p className="text-slate-500 font-medium mt-2">
             {isLogin ? "Secure access to your Global Tourist profile." : "Generate your verifiable encrypted Digital Passport."}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-8 relative z-10">
           <button 
             onClick={() => setIsLogin(true)}
             className={`flex-1 py-2 font-bold text-sm rounded-lg transition-all ${isLogin ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
           >
             Sign In
           </button>
           <button 
             onClick={() => setIsLogin(false)}
             className={`flex-1 py-2 font-bold text-sm rounded-lg transition-all ${!isLogin ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
           >
             Register ID
           </button>
        </div>

        <form onSubmit={handleAuth} className="space-y-4 relative z-10">
           
           {!isLogin && (
              <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2">
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Legal Name</label>
                   <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input type="text" placeholder="John Doe" required className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none text-sm" />
                   </div>
                </div>
                <div>
                   <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">Passport No.</label>
                   <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input type="text" placeholder="P1234567" required className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none text-sm" />
                   </div>
                </div>
              </div>
           )}

           <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 block">Email Address</label>
              <div className="relative">
                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                 <input type="email" placeholder="tourist@example.com" required className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white dark:focus:bg-slate-900 transition-all font-medium" />
              </div>
           </div>

           <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1 flex justify-between">
                 Password
                 {isLogin && <a href="#" className="text-rose-500 hover:text-rose-600 normal-case">Forgot?</a>}
              </label>
              <div className="relative">
                 <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                 <input type="password" placeholder="••••••••" required className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white dark:focus:bg-slate-900 transition-all font-medium" />
              </div>
           </div>
           
           <div className="pt-2">
              <button type="submit" className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 rounded-xl shadow-md flex justify-center items-center gap-2 transition-transform active:scale-95">
                {isLogin ? <><LogIn className="h-5 w-5" /> Sign In securely</> : <><ArrowRight className="h-5 w-5" /> Generate Digital ID</>}
              </button>
           </div>
           
           <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
              <span className="flex-shrink-0 mx-4 text-xs font-medium text-slate-400">or continue with</span>
              <div className="flex-grow border-t border-slate-200 dark:border-slate-800"></div>
           </div>

           {/* Google Auth Mock Button */}
           <button onClick={() => setShowGoogleAuth(true)} type="button" className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 font-bold py-3 rounded-xl flex justify-center items-center gap-3 transition-colors shadow-sm">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-5 w-5">
               <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
               <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
               <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.519-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
               <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
             </svg>
             Continue with Google
           </button>
        </form>

      </div>
    </div>
  )
}
