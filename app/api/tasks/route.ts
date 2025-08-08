import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  const tasks = await prisma.task.findMany({ include: { todos: true }, orderBy: { createdAt: 'desc' } })
  return NextResponse.json(tasks)
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  if (!body.title) return new NextResponse('Missing title', { status: 400 })
  const task = await prisma.task.create({ data: { title: body.title } })
  return NextResponse.json(task, { status: 201 })
}
