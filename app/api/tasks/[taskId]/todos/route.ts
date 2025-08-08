import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

interface Params { params: { taskId: string } }

export async function POST(req: Request, { params }: Params) {
  const { taskId } = params
  const body = await req.json().catch(() => ({}))
  if (!body.title) return new NextResponse('Missing title', { status: 400 })
  const todo = await prisma.todo.create({ data: { title: body.title, taskId } })
  return NextResponse.json(todo, { status: 201 })
}
