import { PrismaClient, Prisma } from '@prisma/client'

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

// Optional: reduce connection usage in serverless (pgBouncer friendly)
const prismaOptions: Prisma.PrismaClientOptions = {
  log: (process.env.DEBUG_DB ? ['query', 'info', 'warn', 'error'] : ['error']) as Prisma.LogLevel[]
}

export const prisma = global.prisma || new PrismaClient(prismaOptions)
if (process.env.NODE_ENV !== 'production') global.prisma = prisma

export async function verifyDbConnection(): Promise<{ ok: boolean; error?: string }> {
  try {
    await prisma.$queryRaw`SELECT 1` // simple ping
    return { ok: true }
  } catch (e: any) {
    return { ok: false, error: e?.message || 'Unknown DB error' }
  }
}
