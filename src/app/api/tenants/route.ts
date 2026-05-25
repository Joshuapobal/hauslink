/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET /api/tenants - Get tenants for landlord's properties
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user || (user.role !== 'landlord' && user.role !== 'admin')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Get all tenants with active agreements in landlord's properties
    const { data, error } = await supabase
      .from('tenant_agreements')
      .select(`
        id,
        start_date,
        end_date,
        status,
        rent_amount,
        unit:units(
          unit_number,
          property:properties(
            id,
            name,
            location
          )
        ),
        tenant:profiles!tenant_agreements_tenant_id_fkey(
          id,
          full_name,
          email,
          phone_number,
          avatar_url
        )
      `)
      .eq('landlord_id', user.id)
      .eq('status', 'active')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    // Group by tenant
    const tenants = data?.reduce((acc: any, agreement: any) => {
      const tenant = agreement.tenant;
      if (!acc[tenant.id]) {
        acc[tenant.id] = {
          ...tenant,
          properties: [],
          agreements: []
        };
      }
      acc[tenant.id].properties.push(agreement.unit.property);
      acc[tenant.id].agreements.push(agreement);
      return acc;
    }, {});
    
    return NextResponse.json({ 
      success: true, 
      data: Object.values(tenants || {}),
      count: Object.keys(tenants || {}).length
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}