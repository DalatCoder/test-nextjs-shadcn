'use client'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'

interface Todo { id: string; title: string; completed: boolean; taskId: string }
interface Task { id: string; title: string; description?: string | null; todos: Todo[] }

export function TaskBoardClient() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)
  const [newTask, setNewTask] = useState('')

  async function load() {
    setLoading(true)
    const res = await fetch('/api/tasks')
    const data = await res.json()
    setTasks(data)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function createTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTask.trim()) return
    const res = await fetch('/api/tasks', { method: 'POST', body: JSON.stringify({ title: newTask }) })
    if (res.ok) { setNewTask(''); load() }
  }

  async function addTodo(taskId: string, title: string) {
    await fetch(`/api/tasks/${taskId}/todos`, { method: 'POST', body: JSON.stringify({ title }) })
    load()
  }

  async function toggleTodo(todo: Todo) {
    await fetch(`/api/todos/${todo.id}`, { method: 'PATCH', body: JSON.stringify({ completed: !todo.completed }) })
    load()
  }

  return (
    <div className="space-y-6">
      <form onSubmit={createTask} className="flex gap-2 max-w-md">
        <Input placeholder="Tên Task mới" value={newTask} onChange={e => setNewTask(e.target.value)} />
        <Button type="submit">Thêm</Button>
      </form>
      {loading && <div>Đang tải...</div>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tasks.map(t => (
          <Card key={t.id}>
            <CardHeader>
              <CardTitle>{t.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <TodoList task={t} onAdd={title => addTodo(t.id, title)} onToggle={toggleTodo} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function TodoList({ task, onAdd, onToggle }: { task: Task; onAdd: (title: string) => void; onToggle: (todo: Todo) => void }) {
  const [title, setTitle] = useState('')
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    await onAdd(title)
    setTitle('')
  }
  return (
    <div className="space-y-3">
      <ul className="space-y-1">
        {task.todos.map(td => (
          <li key={td.id} className="flex items-center gap-2 text-sm">
            <Checkbox checked={td.completed} onCheckedChange={() => onToggle(td)} />
            <span className={td.completed ? 'line-through text-muted-foreground' : ''}>{td.title}</span>
          </li>
        ))}
        {!task.todos.length && <li className="text-xs text-muted-foreground">Chưa có TODO</li>}
      </ul>
      <form onSubmit={submit} className="flex gap-2">
        <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="Thêm TODO" />
        <Button type="submit" size="sm">+</Button>
      </form>
    </div>
  )
}
