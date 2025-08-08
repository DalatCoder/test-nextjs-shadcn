import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

interface Params { params: { todoId: string } }

export async function PATCH(req: Request, { params }: Params) {
  const { todoId } = params
  const body = await req.json().catch(() => ({}))
  const { completed } = body
  if (typeof completed !== 'boolean') return new NextResponse('Missing completed boolean', { status: 400 })
  const updated = await prisma.todo.update({ where: { id: todoId }, data: { completed } })
  return NextResponse.json(updated)
}
