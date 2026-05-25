/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// ============================================
// HELPER FUNCTIONS
// ============================================

const parseQueryParams = (searchParams: URLSearchParams) => {
  return {
    country: searchParams.get('country'),
    city: searchParams.get('city'),
    property_type: searchParams.get('property_type'),
    is_published: searchParams.has('is_published') 
      ? searchParams.get('is_published') === 'true' 
      : undefined,
    my_properties: searchParams.has('my_properties'),
    limit: parseInt(searchParams.get('limit') || '20'),
    offset: parseInt(searchParams.get('offset') || '0'),
    min_rent: searchParams.get('min_rent') ? parseInt(searchParams.get('min_rent')!) : undefined,
    max_rent: searchParams.get('max_rent') ? parseInt(searchParams.get('max_rent')!) : undefined,
    min_price: searchParams.get('min_price') ? parseInt(searchParams.get('min_price')!) : undefined,
    max_price: searchParams.get('max_price') ? parseInt(searchParams.get('max_price')!) : undefined,
  };
};

const validatePropertyData = (body: any, isUpdate: boolean = false) => {
  const errors: string[] = [];
  
  if (!isUpdate) {
    if (!body.name) errors.push('Property name is required');
    if (!body.property_type) errors.push('Property type is required');
    if (!body.country) errors.push('Country is required');
    if (!body.city) errors.push('City is required');
  }
  
  if (body.rent_amount && body.rent_amount <= 0) {
    errors.push('Rent amount must be greater than 0');
  }
  
  if (body.sale_price && body.sale_price <= 0) {
    errors.push('Sale price must be greater than 0');
  }
  
  return { isValid: errors.length === 0, errors };
};

// ============================================
// GET /api/properties - Get all properties (with filters)
// ============================================
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    const { searchParams } = new URL(request.url);
    const params = parseQueryParams(searchParams);
    
    let query = supabase
      .from('properties')
      .select(`
        *,
        landlord:profiles!properties_landlord_id_fkey(
          id,
          full_name,
          email,
          phone_number,
          avatar_url
        ),
        units:units(count)
      `);
    
    // Apply filters
    if (params.country) {
      query = query.eq('country', params.country);
    }
    if (params.city) {
      query = query.ilike('city', `%${params.city}%`);
    }
    if (params.property_type) {
      query = query.eq('property_type', params.property_type);
    }
    if (params.is_published !== undefined) {
      query = query.eq('is_published', params.is_published);
    }
    
    // Price filters for rent
    if (params.min_rent) {
      query = query.gte('rent_amount', params.min_rent);
    }
    if (params.max_rent) {
      query = query.lte('rent_amount', params.max_rent);
    }
    
    // Price filters for sale
    if (params.min_price) {
      query = query.gte('sale_price', params.min_price);
    }
    if (params.max_price) {
      query = query.lte('sale_price', params.max_price);
    }
    
    // Landlord filter (for their own properties)
    if (user && params.my_properties && user.role === 'landlord') {
      query = query.eq('landlord_id', user.id);
    }
    
    // Sort by newest first
    query = query.order('created_at', { ascending: false });
    
    // Pagination
    query = query.range(params.offset, params.offset + params.limit - 1);
    
    const { data, error, count } = await query;
    
    if (error) throw error;
    
    return NextResponse.json({
      success: true,
      data,
      pagination: { 
        limit: params.limit, 
        offset: params.offset, 
        total: count || 0 
      }
    });
  } catch (error: any) {
    console.error('GET properties error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch properties' },
      { status: 500 }
    );
  }
}

// ============================================
// POST /api/properties - Create a new property (Landlord only)
// ============================================
export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    if (user.role !== 'landlord' && user.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Only landlords can create properties' },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    
    // Validate required fields
    const validation = validatePropertyData(body, false);
    if (!validation.isValid) {
      return NextResponse.json(
        { 
          success: false, 
          error: validation.errors[0],
          errors: validation.errors,
          code: 'VALIDATION_ERROR'
        },
        { status: 400 }
      );
    }
    
    // Prepare property data (NO bedrooms/bathrooms)
    const propertyData: any = {
      name: body.name,
      description: body.description || null,
      property_type: body.property_type,
      country: body.country,
      city: body.city,
      district: body.district || null,
      sector: body.sector || null,
      street: body.street || null,
      plot_number: body.plot_number || null,
      latitude: body.latitude || null,
      longitude: body.longitude || null,
      nearby_landmarks: body.nearby_landmarks || [],
      rent_amount: body.rent_amount || null,
      sale_price: body.sale_price || null,
      deposit_amount: body.deposit_amount || null,
      square_meters: body.square_meters || null,
      amenities: body.amenities || {},
      images: body.images || [],
      is_published: body.is_published !== undefined ? body.is_published : true,
      available_from: body.available_from || null,
      total_units: body.total_units || 1,
      parking_spots: body.parking_spots || 0,
      has_elevator: body.has_elevator || false,
      has_generator: body.has_generator || false,
      has_security: body.has_security || false,
      landlord_id: user.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    
    // Only include if provided (for draft saves)
    if (body.is_featured !== undefined) propertyData.is_featured = body.is_featured;
    if (body.video_url) propertyData.video_url = body.video_url;
    if (body.virtual_tour_url) propertyData.virtual_tour_url = body.virtual_tour_url;
    
    const { data, error } = await supabase
      .from('properties')
      .insert(propertyData)
      .select()
      .single();
    
    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to create property' },
        { status: 500 }
      );
    }
    
    return NextResponse.json({ 
      success: true, 
      data,
      message: body.is_published ? 'Property published successfully' : 'Property saved as draft'
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('POST property error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create property' },
      { status: 500 }
    );
  }
}

// ============================================
// PUT /api/properties/[id] - Update a property
// ============================================
export async function PUT(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Extract property ID from URL
    const url = new URL(request.url);
    const segments = url.pathname.split('/');
    const propertyId = segments[segments.length - 1];
    
    if (!propertyId || propertyId === 'properties') {
      return NextResponse.json(
        { success: false, error: 'Property ID is required' },
        { status: 400 }
      );
    }
    
    // Verify ownership
    const { data: existingProperty, error: checkError } = await supabase
      .from('properties')
      .select('landlord_id')
      .eq('id', propertyId)
      .single();
    
    if (checkError || !existingProperty) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }
    
    if (existingProperty.landlord_id !== user.id && user.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'You do not own this property' },
        { status: 403 }
      );
    }
    
    const body = await request.json();
    const validation = validatePropertyData(body, true);
    if (!validation.isValid) {
      return NextResponse.json(
        { success: false, error: validation.errors[0] },
        { status: 400 }
      );
    }
    
    const { data, error } = await supabase
      .from('properties')
      .update({
        ...body,
        updated_at: new Date().toISOString(),
      })
      .eq('id', propertyId)
      .select()
      .single();
    
    if (error) throw error;
    
    return NextResponse.json({ 
      success: true, 
      data,
      message: 'Property updated successfully'
    });
    
  } catch (error: any) {
    console.error('PUT property error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update property' },
      { status: 500 }
    );
  }
}

// ============================================
// DELETE /api/properties/[id] - Delete a property
// ============================================
export async function DELETE(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    // Extract property ID from URL
    const url = new URL(request.url);
    const segments = url.pathname.split('/');
    const propertyId = segments[segments.length - 1];
    
    if (!propertyId || propertyId === 'properties') {
      return NextResponse.json(
        { success: false, error: 'Property ID is required' },
        { status: 400 }
      );
    }
    
    // Verify ownership
    const { data: existingProperty, error: checkError } = await supabase
      .from('properties')
      .select('landlord_id')
      .eq('id', propertyId)
      .single();
    
    if (checkError || !existingProperty) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }
    
    if (existingProperty.landlord_id !== user.id && user.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'You do not own this property' },
        { status: 403 }
      );
    }
    
    // Delete the property (units will be cascade deleted)
    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', propertyId);
    
    if (error) throw error;
    
    return NextResponse.json({ 
      success: true, 
      message: 'Property deleted successfully'
    });
    
  } catch (error: any) {
    console.error('DELETE property error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete property' },
      { status: 500 }
    );
  }
}