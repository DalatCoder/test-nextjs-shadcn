import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

interface Params { params: { todoId: string } }

export async function PATCH(req: Request, { params }: Params) {
  const { todoId } = params
  let body: any
  try { body = await req.json() } catch { body = {} }
  const { completed } = body
  if (typeof completed !== 'boolean') return new NextResponse('Missing completed boolean', { status: 400 })
  try {
    const updated = await prisma.todo.update({ where: { id: todoId }, data: { completed } })
    return NextResponse.json(updated)
  } catch (e: any) {
    return new NextResponse(`DB error: ${e?.message || 'unknown'}`, { status: 500 })
  }
}
