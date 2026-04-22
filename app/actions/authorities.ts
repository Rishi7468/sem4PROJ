"use server"

import { prisma } from "@/lib/prisma"

export async function fetchActiveIncidents() {
  try {
    const incidents = await prisma.incident.findMany({
      where: {
        active: true,
        type: "sos",
      },
      orderBy: {
        createdAt: "desc"
      }
    })
    return { success: true, incidents }
  } catch (error) {
    console.error("Failed fetching incidents:", error)
    return { success: false, incidents: [] }
  }
}

export async function resolveIncident(id: string) {
    try {
      await prisma.incident.update({
        where: { id },
        data: { active: false }
      })
      return { success: true }
    } catch {
      return { success: false }
    }
}
