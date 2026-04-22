"use server"

import { prisma } from "@/lib/prisma"

export async function submitReview(data: { location: string, lat: number, lng: number, rating: number, review: string }) {
  try {
    const res = await prisma.communityReview.create({
      data: {
        location: data.location,
        lat: data.lat,
        lng: data.lng,
        rating: data.rating,
        review: data.review,
      }
    })
    return { success: true, entry: res }
  } catch (error) {
    console.error("Failed to submit community review:", error)
    return { success: false }
  }
}

export async function fetchCommunityReviews() {
  try {
    const reviews = await prisma.communityReview.findMany({
      orderBy: { createdAt: "desc" },
      take: 50
    })
    return { success: true, reviews }
  } catch (error) {
    console.error("Failed fetching reviews:", error)
    return { success: false, reviews: [] }
  }
}
