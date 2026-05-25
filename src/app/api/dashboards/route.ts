/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET /api/dashboard - Get landlord dashboard data
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user || (user.role !== 'landlord' && user.role !== 'admin')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Get properties count
    const { count: propertiesCount } = await supabase
      .from('properties')
      .select('*', { count: 'exact', head: true })
      .eq('landlord_id', user.id);
    
    // Get units count
    const { data: unitsData } = await supabase
      .from('units')
      .select(`
        id,
        is_available,
        is_occupied,
        property:properties(landlord_id)
      `)
      .eq('property.landlord_id', user.id);
    
    const totalUnits = unitsData?.length || 0;
    const occupiedUnits = unitsData?.filter(u => u.is_occupied).length || 0;
    const availableUnits = unitsData?.filter(u => u.is_available && !u.is_occupied).length || 0;
    
    // Get active tenants
    const { count: activeTenants } = await supabase
      .from('tenant_agreements')
      .select('*', { count: 'exact', head: true })
      .eq('landlord_id', user.id)
      .eq('status', 'active');
    
    // Get pending applications
    const { count: pendingApplications } = await supabase
      .from('applications')
      .select('*', { count: 'exact', head: true })
      .eq('unit.property.landlord_id', user.id)
      .eq('status', 'pending');
    
    // Get pending maintenance
    const { count: pendingMaintenance } = await supabase
      .from('maintenance_requests')
      .select('*', { count: 'exact', head: true })
      .eq('unit.property.landlord_id', user.id)
      .eq('status', 'pending');
    
    // Get monthly revenue
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const { data: payments } = await supabase
      .from('payments')
      .select('amount_paid, paid_at')
      .eq('tenant_agreements.landlord_id', user.id)
      .gte('paid_at', sixMonthsAgo.toISOString())
      .eq('status', 'paid');
    
    const monthlyRevenue = Array(6).fill(0);
    payments?.forEach(payment => {
      const month = new Date(payment.paid_at).getMonth();
      const currentMonth = new Date().getMonth();
      const index = (currentMonth - month + 6) % 6;
      if (index < 6) monthlyRevenue[index] += Number(payment.amount_paid);
    });
    
    return NextResponse.json({
      success: true,
      data: {
        properties: { total: propertiesCount || 0 },
        units: {
          total: totalUnits,
          occupied: occupiedUnits,
          available: availableUnits,
          occupancyRate: totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0
        },
        tenants: { active: activeTenants || 0 },
        applications: { pending: pendingApplications || 0 },
        maintenance: { pending: pendingMaintenance || 0 },
        revenue: {
          monthly: monthlyRevenue,
          total: monthlyRevenue.reduce((a, b) => a + b, 0)
        }
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}