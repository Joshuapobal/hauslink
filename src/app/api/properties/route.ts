/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

// Regular client for normal operations
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// ✅ ADMIN CLIENT - Server-side only (never expose to client)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // This should be in your .env.local
);

// ============================================
// TYPES
// ============================================

interface QueryParams {
  country: string | null;
  city: string | null;
  property_type: string | null;
  is_published: boolean | undefined;
  my_properties: boolean;
  limit: number;
  offset: number;
  min_rent: number | undefined;
  max_rent: number | undefined;
  min_price: number | undefined;
  max_price: number | undefined;
}

interface AuthenticatedUser {
  id: string;
  email: string;
  role?: string;
  first_name?: string;
  last_name?: string;
}

// ============================================
// HELPER FUNCTIONS
// ============================================

const parseQueryParams = (searchParams: URLSearchParams): QueryParams => ({
  country: searchParams.get('country'),
  city: searchParams.get('city'),
  property_type: searchParams.get('property_type'),
  is_published: searchParams.has('is_published') 
    ? searchParams.get('is_published') === 'true' 
    : undefined,
  my_properties: searchParams.has('my_properties'),
  limit: parseInt(searchParams.get('limit') || '20', 10),
  offset: parseInt(searchParams.get('offset') || '0', 10),
  min_rent: searchParams.get('min_rent') ? parseInt(searchParams.get('min_rent')!, 10) : undefined,
  max_rent: searchParams.get('max_rent') ? parseInt(searchParams.get('max_rent')!, 10) : undefined,
  min_price: searchParams.get('min_price') ? parseInt(searchParams.get('min_price')!, 10) : undefined,
  max_price: searchParams.get('max_price') ? parseInt(searchParams.get('max_price')!, 10) : undefined,
});

const validatePropertyData = (body: any, isUpdate: boolean = false): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!isUpdate) {
    if (!body.name?.trim()) errors.push('Property name is required');
    if (!body.property_type) errors.push('Property type is required');
    if (!body.country) errors.push('Country is required');
    if (!body.city?.trim()) errors.push('City is required');
  }
  
  if (body.rent_amount && body.rent_amount <= 0) {
    errors.push('Rent amount must be greater than 0');
  }
  
  if (body.sale_price && body.sale_price <= 0) {
    errors.push('Sale price must be greater than 0');
  }
  
  return { isValid: errors.length === 0, errors };
};

const extractPropertyId = (url: string): string | null => {
  const segments = url.split('/');
  const propertyId = segments[segments.length - 1];
  return propertyId && propertyId !== 'properties' ? propertyId : null;
};

// ✅ FIXED: Use admin client to bypass RLS and create profile
const getOrCreateProfile = async (userId: string, email: string, userMetadata?: any): Promise<any> => {
  // First try to get existing profile with regular client
  const { data: existingProfile, error: fetchError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (existingProfile) {
    console.log('Profile found for user:', userId);
    return existingProfile;
  }

  console.log('Profile not found for user:', userId, '- creating with admin client');
  
  // Extract name from metadata
  const firstName = userMetadata?.first_name || userMetadata?.firstName || '';
  const lastName = userMetadata?.last_name || userMetadata?.lastName || '';
  const fullName = (firstName && lastName) 
    ? `${firstName} ${lastName}` 
    : userMetadata?.full_name || email.split('@')[0];
  
  // Prepare minimal profile data (only include columns that definitely exist)
  const profileData = {
    id: userId,
    email: email,
    full_name: fullName,
    first_name: firstName || null,
    last_name: lastName || null,
    role: 'landlord',
    is_active: true,
    is_banned: false,
    kyc_verified: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  console.log('Inserting profile with data:', JSON.stringify(profileData, null, 2));

  // Use admin client to bypass RLS policies
  const { data: newProfile, error: insertError } = await supabaseAdmin
    .from('profiles')
    .insert(profileData)
    .select()
    .single();

  if (insertError) {
    console.error('Failed to create profile with admin client:', insertError);
    console.error('Error code:', insertError.code);
    console.error('Error message:', insertError.message);
    throw new Error(`Could not create user profile: ${insertError.message}`);
  }

  console.log('Profile created successfully for user:', userId);
  return newProfile;
};

const verifyOwnership = async (propertyId: string, userId: string, userRole: string): Promise<void> => {
  const { data: property, error } = await supabase
    .from('properties')
    .select('landlord_id')
    .eq('id', propertyId)
    .single();
  
  if (error || !property) {
    throw new Error('Property not found');
  }
  
  if (property.landlord_id !== userId && userRole !== 'admin') {
    throw new Error('You do not have permission to modify this property');
  }
};

const sendErrorResponse = (message: string, status: number = 500, details?: any) => {
  console.error(`API Error (${status}):`, message, details);
  return NextResponse.json(
    { 
      success: false, 
      error: message,
      ...(details && { details })
    },
    { status }
  );
};

const sendSuccessResponse = (data: any, message?: string, status: number = 200) => {
  return NextResponse.json(
    { 
      success: true, 
      data,
      ...(message && { message })
    },
    { status }
  );
};

const buildPropertyQuery = (params: QueryParams, user?: AuthenticatedUser) => {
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
  if (params.country) query = query.eq('country', params.country);
  if (params.city) query = query.ilike('city', `%${params.city}%`);
  if (params.property_type) query = query.eq('property_type', params.property_type);
  if (params.is_published !== undefined) query = query.eq('is_published', params.is_published);
  
  // Price filters for rent
  if (params.min_rent) query = query.gte('rent_amount', params.min_rent);
  if (params.max_rent) query = query.lte('rent_amount', params.max_rent);
  
  // Price filters for sale
  if (params.min_price) query = query.gte('sale_price', params.min_price);
  if (params.max_price) query = query.lte('sale_price', params.max_price);
  
  // Landlord filter (for their own properties)
  if (user && params.my_properties && user.role === 'landlord') {
    query = query.eq('landlord_id', user.id);
  }
  
  // Sort and paginate
  query = query
    .order('created_at', { ascending: false })
    .range(params.offset, params.offset + params.limit - 1);
  
  return query;
};

const preparePropertyData = (body: any, landlordId: string) => {
  return {
    name: body.name?.trim(),
    description: body.description || null,
    property_type: body.property_type,
    country: body.country,
    city: body.city?.trim(),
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
    is_featured: body.is_featured || false,
    video_url: body.video_url || null,
    virtual_tour_url: body.virtual_tour_url || null,
    landlord_id: landlordId,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
};

// ============================================
// GET /api/properties - Get all properties (with filters)
// ============================================
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    const { searchParams } = new URL(request.url);
    const params = parseQueryParams(searchParams);
    
    const query = buildPropertyQuery(params, user || undefined);
    const { data, error, count } = await query;
    
    if (error) throw error;
    
    return sendSuccessResponse({
      properties: data || [],
      pagination: { 
        limit: params.limit, 
        offset: params.offset, 
        total: count || 0 
      }
    });
    
  } catch (error: any) {
    console.error('GET properties error:', error);
    return sendErrorResponse(error.message || 'Failed to fetch properties');
  }
}

// ============================================
// POST /api/properties - Create a new property (Landlord only)
// ============================================
export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return sendErrorResponse('Unauthorized - Please log in', 401);
    }
    
    // ✅ Get or create profile using admin client
    const profile = await getOrCreateProfile(user.id, user.email, user);
    
    // Verify user is a landlord or admin
    const userRole = user.role || profile.role;
    if (userRole !== 'landlord' && userRole !== 'admin') {
      return sendErrorResponse('Only landlords can create properties', 403);
    }
    
    const body = await request.json();
    
    // Validate required fields
    const validation = validatePropertyData(body, false);
    if (!validation.isValid) {
      return sendErrorResponse(validation.errors[0], 400, { errors: validation.errors });
    }
    
    // Prepare and insert property
    const propertyData = preparePropertyData(body, profile.id);
    
    const { data, error } = await supabase
      .from('properties')
      .insert(propertyData)
      .select()
      .single();
    
    if (error) {
      console.error('Supabase insert error:', error);
      throw new Error(error.message);
    }
    
    const message = body.is_published 
      ? 'Property published successfully' 
      : 'Property saved as draft';
    
    return sendSuccessResponse(data, message, 201);
    
  } catch (error: any) {
    console.error('POST property error:', error);
    return sendErrorResponse(error.message || 'Failed to create property');
  }
}

// ============================================
// PUT /api/properties/[id] - Update a property
// ============================================
export async function PUT(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return sendErrorResponse('Unauthorized - Please log in', 401);
    }
    
    const propertyId = extractPropertyId(request.url);
    if (!propertyId) {
      return sendErrorResponse('Property ID is required', 400);
    }
    
    // Verify ownership
    await verifyOwnership(propertyId, user.id, user.role || '');
    
    const body = await request.json();
    
    // Validate update data (skip required field validation for updates)
    const validation = validatePropertyData(body, true);
    if (!validation.isValid) {
      return sendErrorResponse(validation.errors[0], 400);
    }
    
    // Remove fields that shouldn't be updated directly
    const { id, created_at, landlord_id, ...updateData } = body;
    
    const { data, error } = await supabase
      .from('properties')
      .update({
        ...updateData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', propertyId)
      .select()
      .single();
    
    if (error) throw error;
    
    if (!data) {
      return sendErrorResponse('Property not found after update', 404);
    }
    
    return sendSuccessResponse(data, 'Property updated successfully');
    
  } catch (error: any) {
    console.error('PUT property error:', error);
    
    if (error.message === 'Property not found') {
      return sendErrorResponse(error.message, 404);
    }
    if (error.message === 'You do not have permission to modify this property') {
      return sendErrorResponse(error.message, 403);
    }
    
    return sendErrorResponse(error.message || 'Failed to update property');
  }
}

// ============================================
// DELETE /api/properties/[id] - Delete a property
// ============================================
export async function DELETE(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return sendErrorResponse('Unauthorized - Please log in', 401);
    }
    
    const propertyId = extractPropertyId(request.url);
    if (!propertyId) {
      return sendErrorResponse('Property ID is required', 400);
    }
    
    // Verify ownership
    await verifyOwnership(propertyId, user.id, user.role || '');
    
    // Check if property has any units before deletion (optional warning)
    const { count: unitCount, error: countError } = await supabase
      .from('units')
      .select('*', { count: 'exact', head: true })
      .eq('property_id', propertyId);
    
    if (!countError && unitCount && unitCount > 0) {
      console.warn(`Deleting property ${propertyId} with ${unitCount} units`);
    }
    
    // Delete the property (units will be cascade deleted)
    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', propertyId);
    
    if (error) throw error;
    
    return sendSuccessResponse(null, 'Property deleted successfully');
    
  } catch (error: any) {
    console.error('DELETE property error:', error);
    
    if (error.message === 'Property not found') {
      return sendErrorResponse(error.message, 404);
    }
    if (error.message === 'You do not have permission to modify this property') {
      return sendErrorResponse(error.message, 403);
    }
    
    return sendErrorResponse(error.message || 'Failed to delete property');
  }
}