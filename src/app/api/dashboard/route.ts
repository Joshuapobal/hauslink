/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/dashboard/route.ts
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
    
    if (!user || user.role !== 'landlord') {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Get properties count
    const { count: totalProperties } = await supabase
      .from('properties')
      .select('*', { count: 'exact', head: true })
      .eq('landlord_id', user.id);
    
    // Get units stats
    const { data: units } = await supabase
      .from('units')
      .select(`
        id,
        is_occupied,
        property:properties(landlord_id)
      `)
      .eq('property.landlord_id', user.id);
    
    const totalUnits = units?.length || 0;
    const occupiedUnits = units?.filter(u => u.is_occupied).length || 0;
    
    // Get pending applications
    const { count: pendingApplications } = await supabase
      .from('applications')
      .select('*', { count: 'exact', head: true })
      .eq('unit.property.landlord_id', user.id)
      .eq('status', 'pending');
    
    // Get monthly income
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    
    const { data: payments } = await supabase
      .from('payments')
      .select('amount_paid')
      .eq('status', 'paid')
      .gte('paid_at', startOfMonth.toISOString())
      .eq('schedule.agreement.unit.property.landlord_id', user.id);
    
    const monthlyIncome = payments?.reduce((sum, p) => sum + p.amount_paid, 0) || 0;
    
    // Get total tenants
    const { count: totalTenants } = await supabase
      .from('tenant_agreements')
      .select('tenant_id', { count: 'exact', head: true })
      .eq('landlord_id', user.id)
      .eq('status', 'active');
    
    return NextResponse.json({
      success: true,
      data: {
        totalProperties: totalProperties || 0,
        totalUnits,
        occupiedUnits,
        pendingApplications: pendingApplications || 0,
        monthlyIncome,
        totalTenants: totalTenants || 0,
      }
    });
  } catch (error: any) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}