// @/lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr'
import type Database from '../../types/supabase'

// Direct URLs - NO ENV VARIABLES
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const createClient = () => {
  return createBrowserClient<Database>(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  )
}

// Singleton instance for client-side
let clientInstance: ReturnType<typeof createBrowserClient> | null = null

export const supabaseClient = () => {
  if (!clientInstance) {
    clientInstance = createClient()
  }
  return clientInstance
}