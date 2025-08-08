import { prisma } from '@/lib/prisma'
import { TaskBoardClient } from './TaskBoardClient'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  // Preload tasks for initial render (No auth applied yet)
  const tasks = await prisma.task.findMany({ include: { todos: true }, orderBy: { createdAt: 'desc' } })
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      {/* Hydrate client with initial data via window.__ tasks fetch (simpler to just fetch on client) */}
      <TaskBoardClient />
    </div>
  )
}
