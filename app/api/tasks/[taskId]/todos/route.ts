import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

interface Params { params: { taskId: string } }

export async function POST(req: Request, { params }: Params) {
  const { taskId } = params
  let body: any
  try { body = await req.json() } catch { body = {} }
  if (!body.title) return new NextResponse('Missing title', { status: 400 })
  try {
    const todo = await prisma.todo.create({ data: { title: body.title, taskId } })
    return NextResponse.json(todo, { status: 201 })
  } catch (e: any) {
    return new NextResponse(`DB error: ${e?.message || 'unknown'}`, { status: 500 })
  }
}
