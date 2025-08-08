import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function GET() {
  try {
    const tasks = await prisma.task.findMany({ include: { todos: true }, orderBy: { createdAt: 'desc' } })
    return NextResponse.json(tasks)
  } catch (e: any) {
    return new NextResponse(`DB error: ${e?.message || 'unknown'}`, { status: 500 })
  }
}

export async function POST(req: Request) {
  let body: any
  try { body = await req.json() } catch { body = {} }
  if (!body.title) return new NextResponse('Missing title', { status: 400 })
  try {
    const task = await prisma.task.create({ data: { title: body.title } })
    return NextResponse.json(task, { status: 201 })
  } catch (e: any) {
    return new NextResponse(`DB error: ${e?.message || 'unknown'}`, { status: 500 })
  }
}
