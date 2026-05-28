/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await request.json();
    
    // Validate required fields
    if (!body.property_id) {
      return NextResponse.json({ success: false, error: 'Property ID is required' }, { status: 400 });
    }
    
    if (!body.unit_number) {
      return NextResponse.json({ success: false, error: 'Unit number is required' }, { status: 400 });
    }
    
    if (!body.rent_amount || body.rent_amount <= 0) {
      return NextResponse.json({ success: false, error: 'Valid rent amount is required' }, { status: 400 });
    }
    
    // Verify the property belongs to this landlord
    const { data: property, error: propertyError } = await supabase
      .from('properties')
      .select('landlord_id')
      .eq('id', body.property_id)
      .single();
    
    if (propertyError || !property) {
      return NextResponse.json({ success: false, error: 'Property not found' }, { status: 404 });
    }
    
    if (property.landlord_id !== user.id) {
      return NextResponse.json({ success: false, error: 'You do not own this property' }, { status: 403 });
    }
    
    // Insert unit
    const { data, error } = await supabase
      .from('units')
      .insert({
        property_id: body.property_id,
        unit_number: body.unit_number,
        floor_number: body.floor_number || null,
        bedrooms: body.bedrooms || 1,
        bathrooms: body.bathrooms || 1,
        square_meters: body.square_meters || null,
        rent_amount: body.rent_amount,
        deposit_amount: body.deposit_amount || null,
        service_fee: body.service_fee || 0,
        is_available: body.is_available !== undefined ? body.is_available : true,
        available_from: body.available_from || null,
        features: body.features || [],
        images: body.images || [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();
    
    if (error) {
      console.error('Error creating unit:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
    
    return NextResponse.json({ success: true, data, message: 'Unit created successfully' }, { status: 201 });
    
  } catch (error: any) {
    console.error('POST unit error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}