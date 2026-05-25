/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET() {
  // Now using environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // Debug: Check if env vars are loaded
  console.log('URL:', supabaseUrl)
  console.log('Key exists:', !!supabaseKey)

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({
      success: false,
      error: 'Missing environment variables',
      url: supabaseUrl,
      hasKey: !!supabaseKey
    }, { status: 500 })
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey)
    const { error } = await supabase.auth.getSession()
    
    return NextResponse.json({
      success: !error,
      error: error?.message || null,
      message: !error ? 'Connected to Supabase!' : 'Connection failed'
    })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message })
  }
}