"use server"

import { prisma } from "@/lib/prisma"

export async function submitSOSAlert(lat: number, lng: number) {
  try {
    const incident = await prisma.incident.create({
      data: {
        type: "sos",
        description: "Emergency SOS triggered by user",
        lat: lat,
        lng: lng,
        active: true,
      }
    })

    return { success: true, incidentId: incident.id }
  } catch (error) {
    console.error("SOS Trigger Failed:", error)
    return { success: false, error: "Failed to broadcast SOS" }
  }
}
