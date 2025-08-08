import { prisma } from '@/lib/prisma'
import { TaskBoardClient } from './TaskBoardClient'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  let healthy = true
  try {
    await prisma.task.count()
  } catch (e) {
    healthy = false
    console.error('DB connection failed (safe to continue rendering client fetch).', e)
  }
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      {!healthy && (
        <p className="mb-4 text-sm text-destructive">
          Không kết nối được database ở server render – client sẽ thử fetch qua API sau.
        </p>
      )}
      {/* Hydrate client with initial data via window.__ tasks fetch (simpler to just fetch on client) */}
      <TaskBoardClient />
    </div>
  )
}
