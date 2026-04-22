"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

interface CreateDigitalIdInput {
  touristName: string
  nationality: string
  passportNumber: string
  emergencyContact: string
  targetRegion: string
  durationBounds: string
  photo?: string
}

export async function generateDigitalId(data: CreateDigitalIdInput) {
  try {
    const expiryDate = new Date()
    // Parse durationBounds (e.g., "7" days) from frontend dropdown
    const days = parseInt(data.durationBounds, 10) || 7
    expiryDate.setDate(expiryDate.getDate() + days)

    const user = await prisma.user.create({
      data: {
        touristName: data.touristName,
        nationality: data.nationality,
        passportNumber: data.passportNumber,
        emergencyContact: data.emergencyContact,
        photo: data.photo,
        digitalId: {
          create: {
            expiryDate: expiryDate,
            targetRegion: data.targetRegion,
            verified: true,
          },
        },
      },
      include: {
        digitalId: true,
      },
    })

    revalidatePath("/digital-id")
    return { success: true, user }
  } catch (error: any) {
    console.error("Failed to generate digital ID:", error)
    if (error.code === 'P2002') {
       return { success: false, error: "A Digital ID for this passport number already exists." }
    }
    return { success: false, error: "Unexpected Error: " + (error instanceof Error ? error.message : String(error)) }
  }
}

export async function verifyDigitalId(digitalIdStr: string) {
  try {
    const digitalId = await prisma.digitalId.findUnique({
      where: {
        id: digitalIdStr,
      },
      include: {
        user: true,
      },
    })

    if (!digitalId) {
      return { valid: false, error: "Digital ID not found or invalid" }
    }

    return { valid: true, digitalId: { ...digitalId.user, digitalId } }
  } catch (error) {
    console.error("Failed to verify digital ID:", error)
    return { valid: false, error: "Verification failed." }
  }
}
