// @/lib/supabase/server.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import Database from '@/types/supabase'

// Direct URLs - NO ENV VARIABLES
const SUPABASE_URL = 'https://shmxikhxplpmjeqhzwol.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_pcsqohSr0KDwt-ggZMSCug_mVBXHfP7'

export const supabaseServer = async () => {
  try {
    const cookieStore = await cookies()
    
    const supabase = createServerClient<Database>(
      SUPABASE_URL,
      SUPABASE_ANON_KEY,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
          set(name: string, value: string, options: any) {
            try {
              cookieStore.set({ name, value, ...options })
            } catch (error) {
              console.error('Failed to set cookie:', error)
            }
          },
          remove(name: string, options: any) {
            try {
              cookieStore.set({ name, value: '', ...options })
            } catch (error) {
              console.error('Failed to remove cookie:', error)
            }
          },
        },
      }
    )
    
    return supabase
  } catch (error) {
    console.error('Failed to create Supabase server client:', error)
    throw new Error('Unable to initialize Supabase server client')
  }
}