/* eslint-disable @typescript-eslint/no-explicit-any */
// src/app/api/auth/register-admin/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// ✅ Use named export, NOT default export
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    console.log('📝 Admin registration for:', body.email);
    
    const SUPABASE_URL = 'https://shmxikhxplpmjeqhzwol.supabase.co';
    const SUPABASE_SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNobXhpa2h4cGxwbWplcWh6d29sIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTU1MzQ3NywiZXhwIjoyMDk1MTI5NDc3fQ.fzmHuQLtDtoj0cxWu5fj5NSj6RwY1haQ60PW7FlxxRI';
    
    const adminClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    
    const { data: userData, error } = await adminClient.auth.admin.createUser({
      email: body.email,
      password: body.password,
      email_confirm: true,
      user_metadata: {
        first_name: body.firstName,
        last_name: body.lastName,
        full_name: `${body.firstName} ${body.lastName}`,
        role: body.role,
      }
    });
    
    if (error) {
      console.error('Admin creation error:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }
    
    console.log('✅ Admin created user:', userData.user?.id);
    
    return NextResponse.json(
      { 
        success: true, 
        user: userData.user,
        message: 'User created successfully (no email sent)'
      },
      { status: 201 }
    );
    
  } catch (error: any) {
    console.error('Admin registration error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// Optional: Add OPTIONS handler if needed
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}