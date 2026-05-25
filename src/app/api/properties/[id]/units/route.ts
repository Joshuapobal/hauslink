// app/api/properties/[id]/units/route.ts
/* eslint-disable @typescript-eslint/no-explicit-any */

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// POST /api/properties/[id]/units - Create a new unit
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Await params to get the id (Next.js 15+ requirement)
    const { id } = await params;
    
    console.log('📝 Creating unit for property:', id);
    
    // Get authenticated user
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Verify the user owns this property
    const { data: property, error: propertyError } = await supabase
      .from('properties')
      .select('landlord_id')
      .eq('id', id)
      .single();
    
    if (propertyError || !property) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }
    
    if (property.landlord_id !== user.id) {
      return NextResponse.json(
        { success: false, error: 'You do not own this property' },
        { status: 403 }
      );
    }
    
    // Get request body
    const body = await request.json();
    
    // Validate required fields
    if (!body.unit_number) {
      return NextResponse.json(
        { success: false, error: 'Unit number is required' },
        { status: 400 }
      );
    }
    
    if (!body.rent_amount) {
      return NextResponse.json(
        { success: false, error: 'Rent amount is required' },
        { status: 400 }
      );
    }
    
    // Create the unit
    const { data, error } = await supabase
      .from('units')
      .insert({
        unit_number: body.unit_number,
        floor_number: body.floor_number || null,
        bedrooms: body.bedrooms || 0,
        bathrooms: body.bathrooms || 1,
        square_meters: body.square_meters || null,
        rent_amount: body.rent_amount,
        deposit_amount: body.deposit_amount || null,
        currency: body.currency || 'RWF',
        is_available: body.is_available !== undefined ? body.is_available : true,
        is_occupied: false,
        features: body.features || [],
        images: body.images || [],
        has_prepaid_meter: body.has_prepaid_meter || false,
        meter_number: body.meter_number || null,
        water_meter_number: body.water_meter_number || null,
        property_id: id,
        created_at: new Date(),
        updated_at: new Date()
      })
      .select()
      .single();
    
    if (error) throw error;
    
    console.log('✅ Unit created successfully:', data.id);
    
    return NextResponse.json({ success: true, data }, { status: 201 });
    
  } catch (error: any) {
    console.error('❌ Create unit error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// GET /api/properties/[id]/units - Get all units for a property
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Await params to get the id (Next.js 15+ requirement)
    const { id } = await params;
    
    console.log('📋 Getting units for property:', id);
    
    const { searchParams } = new URL(request.url);
    
    let query = supabase
      .from('units')
      .select('*')
      .eq('property_id', id);
    
    // Filter by availability
    if (searchParams.has('is_available')) {
      query = query.eq('is_available', searchParams.get('is_available') === 'true');
    }
    
    // Filter by bedrooms
    if (searchParams.has('bedrooms')) {
      query = query.eq('bedrooms', parseInt(searchParams.get('bedrooms')!));
    }
    
    // Filter by min rent
    if (searchParams.has('min_rent')) {
      query = query.gte('rent_amount', parseInt(searchParams.get('min_rent')!));
    }
    
    // Filter by max rent
    if (searchParams.has('max_rent')) {
      query = query.lte('rent_amount', parseInt(searchParams.get('max_rent')!));
    }
    
    const { data, error } = await query.order('unit_number');
    
    if (error) throw error;
    
    return NextResponse.json({ 
      success: true, 
      data,
      count: data?.length || 0
    });
    
  } catch (error: any) {
    console.error('❌ Get units error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// PUT /api/properties/[id]/units/[unitId] - Update a unit
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: propertyId } = await params;
    const url = new URL(request.url);
    const unitId = url.pathname.split('/').pop();
    
    console.log('📝 Updating unit:', unitId);
    
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Verify ownership
    const { data: property, error: propertyError } = await supabase
      .from('properties')
      .select('landlord_id')
      .eq('id', propertyId)
      .single();
    
    if (propertyError || !property || property.landlord_id !== user.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    const { data, error } = await supabase
      .from('units')
      .update({
        ...body,
        updated_at: new Date()
      })
      .eq('id', unitId)
      .eq('property_id', propertyId)
      .select()
      .single();
    
    if (error) throw error;
    
    return NextResponse.json({ success: true, data });
    
  } catch (error: any) {
    console.error('❌ Update unit error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// DELETE /api/properties/[id]/units/[unitId] - Delete a unit
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: propertyId } = await params;
    const url = new URL(request.url);
    const unitId = url.pathname.split('/').pop();
    
    console.log('🗑️ Deleting unit:', unitId);
    
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Verify ownership
    const { data: property, error: propertyError } = await supabase
      .from('properties')
      .select('landlord_id')
      .eq('id', propertyId)
      .single();
    
    if (propertyError || !property || property.landlord_id !== user.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 403 }
      );
    }
    
    const { error } = await supabase
      .from('units')
      .delete()
      .eq('id', unitId)
      .eq('property_id', propertyId);
    
    if (error) throw error;
    
    return NextResponse.json({ 
      success: true, 
      message: 'Unit deleted successfully' 
    });
    
  } catch (error: any) {
    console.error('❌ Delete unit error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}