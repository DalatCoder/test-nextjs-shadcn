import { NextResponse } from 'next/server'
import { verifyDbConnection } from '@/lib/prisma'

export const runtime = 'nodejs'

export async function GET() {
  const result = await verifyDbConnection()
  return NextResponse.json({ ok: result.ok, error: result.error })
}
