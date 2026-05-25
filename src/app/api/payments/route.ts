/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/payments/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    let query = supabase
      .from('payments')
      .select(`
        *,
        tenant:profiles!payments_tenant_id_fkey(
          id,
          full_name,
          email
        ),
        schedule:payment_schedules(
          id,
          due_date,
          agreement:tenant_agreements(
            id,
            unit:units(
              unit_number,
              property:properties(
                id,
                name,
                landlord_id
              )
            )
          )
        )
      `);
    
    // Landlord sees payments for their properties
    if (user.role === 'landlord') {
      query = query.eq('schedule.agreement.unit.property.landlord_id', user.id);
    }
    
    const { data, error } = await query.order('created_at', { ascending: false });
    
    if (error) throw error;
    
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}