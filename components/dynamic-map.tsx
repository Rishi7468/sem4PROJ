"use client"

import dynamic from "next/dynamic"

const LiveMapDynamic = dynamic(() => import("@/components/live-map"), {
  ssr: false,
  loading: () => <div className="w-full h-full min-h-[300px] rounded-xl bg-muted animate-pulse" />
})

export function MapWrapper() {
  return <LiveMapDynamic />
}
