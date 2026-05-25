/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET /api/expenses - Get property expenses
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
    const propertyId = searchParams.get('property_id');
    const startDate = searchParams.get('start_date');
    const endDate = searchParams.get('end_date');
    const category = searchParams.get('category');
    
    let query = supabase
      .from('property_expenses')
      .select(`
        *,
        property:properties(id, name),
        created_by:profiles!property_expenses_created_by_fkey(
          id,
          full_name
        )
      `)
      .eq('landlord_id', user.id);
    
    if (propertyId) query = query.eq('property_id', propertyId);
    if (category) query = query.eq('category', category);
    if (startDate) query = query.gte('expense_date', startDate);
    if (endDate) query = query.lte('expense_date', endDate);
    
    const { data, error } = await query.order('expense_date', { ascending: false });
    
    if (error) throw error;
    
    // Calculate totals
    const totals = data?.reduce((acc, expense) => ({
      total: (acc.total || 0) + Number(expense.amount),
      byCategory: {
        ...acc.byCategory,
        [expense.category]: (acc.byCategory?.[expense.category] || 0) + Number(expense.amount)
      }
    }), { total: 0, byCategory: {} });
    
    return NextResponse.json({ 
      success: true, 
      data,
      summary: totals
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST /api/expenses - Add property expense
export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user || (user.role !== 'landlord' && user.role !== 'admin')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    
    const { data, error } = await supabase
      .from('property_expenses')
      .insert({
        ...body,
        landlord_id: user.id,
        created_by: user.id,
        created_at: new Date()
      })
      .select()
      .single();
    
    if (error) throw error;
    
    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}