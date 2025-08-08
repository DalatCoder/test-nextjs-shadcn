import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!

export const supabaseBrowser = () => {
  return createClient(supabaseUrl, supabaseAnonKey)
}

// Server-side client (optionally can use service role for protected operations)
export const supabaseServer = () => {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey
  return createClient(supabaseUrl, key, { auth: { persistSession: false } })
}
