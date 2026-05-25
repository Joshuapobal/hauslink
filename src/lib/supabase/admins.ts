// @/lib/supabase/admin.ts
import { createClient } from '@supabase/supabase-js'
import type Database from '@/types/supabase'

// Direct URLs - Use the CORRECT service role key for YOUR project
const SUPABASE_URL = 'https://shmxikhxplpmjeqhzwol.supabase.co'

// ✅ USE THIS SERVICE ROLE KEY (matches your project ID: shmxikhxplpmjeqhzwol)
const SUPABASE_SERVICE_ROLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNobXhpa2h4cGxwbWplcWh6d29sIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTU1MzQ3NywiZXhwIjoyMDk1MTI5NDc3fQ.ifhGNEnHJxr5Ugm0Zk4vG5r0NeioL8WQISfaBI-6pCs"

const supabaseAdmin = () => {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('Missing Supabase admin credentials')
  }
  
  return createClient<Database>(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
}

export default supabaseAdmin