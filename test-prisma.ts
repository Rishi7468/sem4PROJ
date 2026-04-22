import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log("Connecting...")
  const users = await prisma.user.findMany()
  console.log("Found users:", users)
  
  const created = await prisma.user.create({
      data: {
        touristName: "Test Tourist",
        nationality: "US",
        passportNumber: "T" + Date.now(),
        emergencyContact: "123123",
        digitalId: {
          create: {
            expiryDate: new Date(),
            verified: true
          }
        }
      }
  })
  console.log("Created successfully:", created.id)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
