import { PrismaClient } from '@prisma/client';

// Use a global variable to store the Prisma Client instance to prevent
// multiple instances during hot reloading in development.
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
