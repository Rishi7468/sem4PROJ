"use client"

import dynamic from "next/dynamic"

const AuthorityMapDynamic = dynamic(() => import("@/components/authority-map"), {
  ssr: false,
  loading: () => <div className="w-full h-full min-h-[400px] rounded-xl bg-muted animate-pulse" />
})

export function AuthorityMapWrapper() {
  return <AuthorityMapDynamic />
}
