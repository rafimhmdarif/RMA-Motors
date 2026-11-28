import { PrismaClient } from "@prisma/client";

// Satu koneksi database dipakai bersama supaya tidak membuat banyak
// koneksi baru setiap kali Next.js reload saat development.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
