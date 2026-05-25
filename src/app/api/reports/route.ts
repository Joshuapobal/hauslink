/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET /api/reports - Generate reports (Landlord only)
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user || (user.role !== 'landlord' && user.role !== 'admin')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type'); // income, expenses, occupancy, maintenance
    const propertyId = searchParams.get('property_id');
    const year = parseInt(searchParams.get('year') || new Date().getFullYear().toString());
    
    let reportData = {};
    
    switch (type) {
      case 'income':
        const { data: incomeData } = await supabase
          .from('payments')
          .select('amount_paid, paid_at, payment_method')
          .eq('tenant_agreements.landlord_id', user.id)
          .eq('status', 'paid')
          .gte('paid_at', `${year}-01-01`)
          .lte('paid_at', `${year}-12-31`);
        
        reportData = {
          type: 'income',
          year,
          total: incomeData?.reduce((sum, p) => sum + Number(p.amount_paid), 0) || 0,
          byMonth: groupByMonth(incomeData || [], year),
          byMethod: groupByPaymentMethod(incomeData || [])
        };
        break;
      
      case 'expenses':
        const { data: expensesData } = await supabase
          .from('property_expenses')
          .select('amount, category, expense_date')
          .eq('landlord_id', user.id)
          .gte('expense_date', `${year}-01-01`)
          .lte('expense_date', `${year}-12-31`);
        
        if (propertyId) {
          expensesData?.filter(e => e.property_id === propertyId);
        }
        
        reportData = {
          type: 'expenses',
          year,
          total: expensesData?.reduce((sum, e) => sum + Number(e.amount), 0) || 0,
          byCategory: groupByCategory(expensesData || []),
          byMonth: groupByMonth(expensesData || [], year)
        };
        break;
      
      case 'occupancy':
        const { data: unitsData } = await supabase
          .from('units')
          .select('id, is_occupied, property:properties(name, landlord_id)')
          .eq('property.landlord_id', user.id);
        
        const total = unitsData?.length || 0;
        const occupied = unitsData?.filter(u => u.is_occupied).length || 0;
        
        reportData = {
          type: 'occupancy',
          total_units: total,
          occupied_units: occupied,
          vacant_units: total - occupied,
          occupancy_rate: total > 0 ? (occupied / total) * 100 : 0,
          by_property: groupByProperty(unitsData || [])
        };
        break;
      
      default:
        // Combined dashboard report
        reportData = { message: 'Specify report type: income, expenses, or occupancy' };
    }
    
    return NextResponse.json({ success: true, data: reportData });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// Helper functions
function groupByMonth(data: any[], year: number) {
  const months = Array(12).fill(0);
  data?.forEach(item => {
    const date = new Date(item.paid_at || item.expense_date);
    if (date.getFullYear() === year) {
      months[date.getMonth()] += Number(item.amount_paid || item.amount);
    }
  });
  return months;
}

function groupByPaymentMethod(data: any[]) {
  const methods: Record<string, number> = {};
  data?.forEach(payment => {
    const method = payment.payment_method;
    methods[method] = (methods[method] || 0) + Number(payment.amount_paid);
  });
  return methods;
}

function groupByCategory(data: any[]) {
  const categories: Record<string, number> = {};
  data?.forEach(expense => {
    const category = expense.category;
    categories[category] = (categories[category] || 0) + Number(expense.amount);
  });
  return categories;
}

function groupByProperty(units: any[]) {
  const properties: Record<string, any> = {};
  units?.forEach(unit => {
    const propName = unit.property?.name || 'Unknown';
    if (!properties[propName]) {
      properties[propName] = { total: 0, occupied: 0 };
    }
    properties[propName].total++;
    if (unit.is_occupied) properties[propName].occupied++;
  });
  return Object.entries(properties).map(([name, data]) => ({
    name,
    ...data,
    rate: data.total > 0 ? (data.occupied / data.total) * 100 : 0
  }));
}