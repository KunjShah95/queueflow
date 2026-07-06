import "dotenv/config"
import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"
import bcrypt from "bcryptjs"

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log("Seeding database...")

  const org = await prisma.organization.upsert({
    where: { slug: "queueflow-demo" },
    update: {},
    create: {
      name: "QueueFlow Demo",
      slug: "queueflow-demo",
      timezone: "America/New_York",
      settings: {
        allowWalkIns: true,
        requireAppointmentConfirmation: true,
        maxPartySize: 10,
      },
    },
  })
  console.log(`Organization: ${org.name} (${org.id})`)

  const branch = await prisma.branch.upsert({
    where: { id: "demo-branch-1" },
    update: {},
    create: {
      id: "demo-branch-1",
      organizationId: org.id,
      name: "Downtown Main",
      slug: "downtown-main",
      address: "123 Main Street",
      city: "New York",
      state: "NY",
      zip: "10001",
      phone: "+1 (212) 555-0100",
      email: "downtown@queueflow.ai",
      latitude: 40.7128,
      longitude: -74.006,
      timezone: "America/New_York",
      settings: {
        openHours: { weekday: "9:00-18:00", weekend: "10:00-16:00" },
      },
    },
  })
  console.log(`Branch: ${branch.name} (${branch.id})`)

  const branch2 = await prisma.branch.upsert({
    where: { id: "demo-branch-2" },
    update: {},
    create: {
      id: "demo-branch-2",
      organizationId: org.id,
      name: "Uptown Center",
      slug: "uptown-center",
      address: "456 Park Avenue",
      city: "New York",
      state: "NY",
      zip: "10065",
      phone: "+1 (212) 555-0200",
      email: "uptown@queueflow.ai",
      latitude: 40.7648,
      longitude: -73.973,
      timezone: "America/New_York",
      settings: {
        openHours: { weekday: "8:00-20:00", weekend: "9:00-17:00" },
      },
    },
  })
  console.log(`Branch: ${branch2.name} (${branch2.id})`)

  const passwordHash = await bcrypt.hash("admin123", 12)

  const adminUser = await prisma.user.upsert({
    where: { id: "demo-admin" },
    update: {},
    create: {
      id: "demo-admin",
      organizationId: org.id,
      branchId: branch.id,
      email: "admin@queueflow.ai",
      passwordHash,
      name: "Alex Johnson",
      role: "ADMIN",
      avatar: "/avatars/admin.png",
      phone: "+1 (212) 555-0001",
      emailVerified: true,
    },
  })
  console.log(`Admin: ${adminUser.email} (${adminUser.id})`)

  const staffUser = await prisma.user.upsert({
    where: { id: "demo-staff" },
    update: {},
    create: {
      id: "demo-staff",
      organizationId: org.id,
      branchId: branch.id,
      email: "staff@queueflow.ai",
      passwordHash,
      name: "Dr. Sarah Okafor",
      role: "STAFF",
      avatar: "/avatars/staff1.png",
      phone: "+1 (212) 555-0002",
      emailVerified: true,
    },
  })
  console.log(`Staff: ${staffUser.email} (${staffUser.id})`)

  const staffUser2 = await prisma.user.upsert({
    where: { id: "demo-staff-2" },
    update: {},
    create: {
      id: "demo-staff-2",
      organizationId: org.id,
      branchId: branch.id,
      email: "marcus@queueflow.ai",
      passwordHash,
      name: "Marcus Chen",
      role: "STAFF",
      phone: "+1 (212) 555-0003",
      emailVerified: true,
    },
  })
  console.log(`Staff: ${staffUser2.email} (${staffUser2.id})`)

  const customerUser = await prisma.user.upsert({
    where: { id: "demo-customer" },
    update: {},
    create: {
      id: "demo-customer",
      organizationId: org.id,
      branchId: branch.id,
      email: "customer@queueflow.ai",
      passwordHash,
      name: "Jamie Rivera",
      role: "CUSTOMER",
      phone: "+1 (212) 555-0101",
      emailVerified: true,
    },
  })
  console.log(`Customer: ${customerUser.email} (${customerUser.id})`)

  const service1 = await prisma.service.upsert({
    where: { id: "demo-service-1" },
    update: {},
    create: {
      id: "demo-service-1",
      organizationId: org.id,
      branchId: branch.id,
      name: "General Consultation",
      description: "Standard consultation with a healthcare professional",
      durationMinutes: 30,
      priceCents: 7500,
      currency: "usd",
      category: "consultation",
      maxQueueSize: 20,
      bufferMinutes: 5,
    },
  })
  console.log(`Service: ${service1.name}`)

  const service2 = await prisma.service.upsert({
    where: { id: "demo-service-2" },
    update: {},
    create: {
      id: "demo-service-2",
      organizationId: org.id,
      branchId: branch.id,
      name: "Dental Cleaning",
      description: "Professional dental hygiene cleaning",
      durationMinutes: 60,
      priceCents: 15000,
      currency: "usd",
      category: "dental",
      maxQueueSize: 10,
      bufferMinutes: 10,
    },
  })
  console.log(`Service: ${service2.name}`)

  const service3 = await prisma.service.upsert({
    where: { id: "demo-service-3" },
    update: {},
    create: {
      id: "demo-service-3",
      organizationId: org.id,
      branchId: branch.id,
      name: "Quick Check",
      description: "Rapid 15-minute check for vitals and brief concerns",
      durationMinutes: 15,
      priceCents: 3500,
      currency: "usd",
      category: "consultation",
      maxQueueSize: 30,
      bufferMinutes: 0,
    },
  })
  console.log(`Service: ${service3.name}`)

  await prisma.service.upsert({
    where: { id: "demo-service-4" },
    update: {},
    create: {
      id: "demo-service-4",
      organizationId: org.id,
      branchId: branch2.id,
      name: "Eye Examination",
      description: "Comprehensive vision test and eye health assessment",
      durationMinutes: 45,
      priceCents: 12000,
      currency: "usd",
      category: "vision",
    },
  })

  await prisma.staffService.upsert({
    where: { id: "demo-ss-1" },
    update: {},
    create: {
      id: "demo-ss-1",
      staffId: staffUser.id,
      serviceId: service1.id,
      organizationId: org.id,
      branchId: branch.id,
    },
  })

  await prisma.staffService.upsert({
    where: { id: "demo-ss-2" },
    update: {},
    create: {
      id: "demo-ss-2",
      staffId: staffUser.id,
      serviceId: service2.id,
      organizationId: org.id,
      branchId: branch.id,
    },
  })

  await prisma.staffService.upsert({
    where: { id: "demo-ss-3" },
    update: {},
    create: {
      id: "demo-ss-3",
      staffId: staffUser2.id,
      serviceId: service1.id,
      organizationId: org.id,
      branchId: branch.id,
    },
  })

  await prisma.staffService.upsert({
    where: { id: "demo-ss-4" },
    update: {},
    create: {
      id: "demo-ss-4",
      staffId: staffUser2.id,
      serviceId: service3.id,
      organizationId: org.id,
      branchId: branch.id,
    },
  })

  console.log("Seed complete!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })
