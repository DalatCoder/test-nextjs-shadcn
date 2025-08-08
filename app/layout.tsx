import './globals.css'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Task Dashboard',
  description: 'Basic Task & Todo management with Next.js + Prisma + Supabase'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <header className="border-b p-4 font-semibold">Task Dashboard</header>
        <main className="flex-1 container py-6">{children}</main>
        <footer className="text-xs text-center p-4 text-muted-foreground">© 2025</footer>
      </body>
    </html>
  )
}
