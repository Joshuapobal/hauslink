/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ unitId: string }> }
) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    
    const { unitId } = await params;
    
    if (!unitId) {
      return NextResponse.json({ success: false, error: 'Unit ID is required' }, { status: 400 });
    }
    
    // First, get the unit to verify ownership through the property
    const { data: unit, error: unitError } = await supabase
      .from('units')
      .select('property_id')
      .eq('id', unitId)
      .single();
    
    if (unitError || !unit) {
      return NextResponse.json({ success: false, error: 'Unit not found' }, { status: 404 });
    }
    
    // Verify the property belongs to this landlord
    const { data: property, error: propertyError } = await supabase
      .from('properties')
      .select('landlord_id')
      .eq('id', unit.property_id)
      .single();
    
    if (propertyError || !property) {
      return NextResponse.json({ success: false, error: 'Property not found' }, { status: 404 });
    }
    
    if (property.landlord_id !== user.id) {
      return NextResponse.json({ success: false, error: 'You do not have permission to delete this unit' }, { status: 403 });
    }
    
    // Delete the unit
    const { error: deleteError } = await supabase
      .from('units')
      .delete()
      .eq('id', unitId);
    
    if (deleteError) {
      console.error('Error deleting unit:', deleteError);
      return NextResponse.json({ success: false, error: deleteError.message }, { status: 500 });
    }
    
    return NextResponse.json({ success: true, message: 'Unit deleted successfully' });
    
  } catch (error: any) {
    console.error('DELETE unit error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}