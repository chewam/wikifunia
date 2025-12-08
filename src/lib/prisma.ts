import { PrismaClient } from "@prisma/client";
import { neon, neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

// Enable global fetch (important for Next.js / Edge compatibility)
neonConfig.fetchConnectionCache = true;

const connectionString = process.env.DATABASE_URL;

// Create Neon HTTP client
const neonClient = neon(connectionString);

// Create Prisma adapter
const adapter = new PrismaNeon(neonClient);

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
