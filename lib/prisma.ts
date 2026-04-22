import { PrismaClient } from "@prisma/client"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Clear the cached instance to force Next.js to pick up the new targetRegion schema
globalForPrisma.prisma = undefined;

export const prisma = new PrismaClient()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma
