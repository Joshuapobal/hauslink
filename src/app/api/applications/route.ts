/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

// ============================================
// CONSTANTS & TYPES
// ============================================

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface ApplicationQueryParams {
  status?: string;
  limit: number;
  offset: number;
}

// Cache control headers to prevent browser caching
const CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  'Pragma': 'no-cache',
  'Expires': '0',
};

// ============================================
// HELPER FUNCTIONS
// ============================================

const validateUser = (user: any) => {
  if (!user) {
    return { valid: false, error: 'Unauthorized', status: 401 };
  }
  return { valid: true };
};

const parseQueryParams = (searchParams: URLSearchParams): ApplicationQueryParams => {
  const limit = parseInt(searchParams.get('limit') || '20');
  const offset = parseInt(searchParams.get('offset') || '0');
  
  return {
    status: searchParams.get('status') || undefined,
    limit: isNaN(limit) ? 20 : limit,
    offset: isNaN(offset) ? 0 : offset,
  };
};

const buildApplicationQuery = (user: any, params: ApplicationQueryParams) => {
  let query = supabase
    .from('applications')
    .select(`
      id,
      status,
      cover_letter,
      monthly_income,
      employment_status,
      employer_name,
      job_title,
      preferred_move_in_date,
      number_of_occupants,
      has_pets,
      created_at,
      reviewed_at,
      rejection_reason,
      approval_notes,
      tenant:profiles!applications_tenant_id_fkey(
        id,
        full_name,
        email,
        phone_number,
        avatar_url
      ),
      unit:units(
        id,
        unit_number,
        floor_number,
        bedrooms,
        bathrooms,
        square_meters,
        rent_amount,
        is_available,
        property:properties(
          id,
          name,
          property_type,
          city,
          district,
          country,
          landlord:profiles!properties_landlord_id_fkey(
            id,
            full_name,
            email,
            phone_number
          )
        )
      )
    `);

  if (user.role === 'landlord') {
    query = query.eq('unit.property.landlord_id', user.id);
  } else if (user.role === 'tenant') {
    query = query.eq('tenant_id', user.id);
  }

  if (params.status) {
    query = query.eq('status', params.status);
  }

  query = query
    .order('created_at', { ascending: false })
    .range(params.offset, params.offset + params.limit - 1);

  return query;
};

// ============================================
// MAIN HANDLER - GET /api/applications
// ============================================

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    const auth = validateUser(user);
    if (!auth.valid) {
      return NextResponse.json(
        { success: false, error: auth.error },
        { status: auth.status, headers: CACHE_HEADERS }
      );
    }

    const { searchParams } = new URL(request.url);
    const params = parseQueryParams(searchParams);
    const query = buildApplicationQuery(user, params);
    const { data, error, count } = await query;

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { success: false, error: 'Failed to fetch applications' },
        { status: 500, headers: CACHE_HEADERS }
      );
    }

    const transformedData = data?.map((app: any) => ({
      id: app.id,
      status: app.status,
      coverLetter: app.cover_letter,
      monthlyIncome: app.monthly_income,
      employmentStatus: app.employment_status,
      employerName: app.employer_name,
      jobTitle: app.job_title,
      preferredMoveInDate: app.preferred_move_in_date,
      numberOfOccupants: app.number_of_occupants,
      hasPets: app.has_pets,
      createdAt: app.created_at,
      reviewedAt: app.reviewed_at,
      rejectionReason: app.rejection_reason,
      approvalNotes: app.approval_notes,
      tenant: app.tenant ? {
        id: app.tenant.id,
        name: app.tenant.full_name,
        email: app.tenant.email,
        phone: app.tenant.phone_number,
        avatar: app.tenant.avatar_url,
      } : null,
      unit: app.unit ? {
        id: app.unit.id,
        number: app.unit.unit_number,
        floor: app.unit.floor_number,
        bedrooms: app.unit.bedrooms,
        bathrooms: app.unit.bathrooms,
        size: app.unit.square_meters,
        rent: app.unit.rent_amount,
        isAvailable: app.unit.is_available,
        property: app.unit.property ? {
          id: app.unit.property.id,
          name: app.unit.property.name,
          type: app.unit.property.property_type,
          city: app.unit.property.city,
          district: app.unit.property.district,
          country: app.unit.property.country,
          landlord: app.unit.property.landlord ? {
            id: app.unit.property.landlord.id,
            name: app.unit.property.landlord.full_name,
            email: app.unit.property.landlord.email,
            phone: app.unit.property.landlord.phone_number,
          } : null,
        } : null,
      } : null,
    }));

    return NextResponse.json(
      {
        success: true,
        data: transformedData,
        meta: {
          limit: params.limit,
          offset: params.offset,
          total: count || data?.length || 0,
          role: user?.role,
        },
      },
      { headers: CACHE_HEADERS }
    );

  } catch (error: any) {
    console.error('Applications API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Internal server error',
        code: 'INTERNAL_SERVER_ERROR',
      },
      { status: 500, headers: CACHE_HEADERS }
    );
  }
}

// ============================================
// POST /api/applications - Create application
// ============================================

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401, headers: CACHE_HEADERS }
      );
    }

    if (user.role !== 'tenant') {
      return NextResponse.json(
        { success: false, error: 'Only tenants can create applications' },
        { status: 403, headers: CACHE_HEADERS }
      );
    }

    const body = await request.json();
    const requiredFields = ['unit_id'];
    const missingFields = requiredFields.filter(field => !body[field]);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Missing required fields: ${missingFields.join(', ')}`,
          code: 'VALIDATION_ERROR',
        },
        { status: 400, headers: CACHE_HEADERS }
      );
    }

    const { data: existingApplication } = await supabase
      .from('applications')
      .select('id, status')
      .eq('unit_id', body.unit_id)
      .eq('tenant_id', user.id)
      .in('status', ['pending', 'reviewing'])
      .single();

    if (existingApplication) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'You already have a pending application for this unit',
          code: 'DUPLICATE_APPLICATION',
        },
        { status: 409, headers: CACHE_HEADERS }
      );
    }

    const { data, error } = await supabase
      .from('applications')
      .insert({
        unit_id: body.unit_id,
        tenant_id: user.id,
        status: 'pending',
        cover_letter: body.cover_letter || null,
        monthly_income: body.monthly_income || null,
        employment_status: body.employment_status || null,
        employer_name: body.employer_name || null,
        job_title: body.job_title || null,
        preferred_move_in_date: body.preferred_move_in_date || null,
        number_of_occupants: body.number_of_occupants || 1,
        has_pets: body.has_pets || false,
        pet_details: body.pet_details || null,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error('Create application error:', error);
      return NextResponse.json(
        { success: false, error: 'Failed to create application' },
        { status: 500, headers: CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      { 
        success: true, 
        data: data,
        message: 'Application submitted successfully',
      },
      { status: 201, headers: CACHE_HEADERS }
    );

  } catch (error: any) {
    console.error('Create application error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Internal server error',
        code: 'INTERNAL_SERVER_ERROR',
      },
      { status: 500, headers: CACHE_HEADERS }
    );
  }
}

// ============================================
// PUT /api/applications/[id] - Update status
// ============================================

export async function PUT(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401, headers: CACHE_HEADERS }
      );
    }

    if (user.role !== 'landlord') {
      return NextResponse.json(
        { success: false, error: 'Only landlords can review applications' },
        { status: 403, headers: CACHE_HEADERS }
      );
    }

    const url = new URL(request.url);
    const segments = url.pathname.split('/');
    const applicationId = segments[segments.length - 1];

    if (!applicationId || applicationId === 'applications') {
      return NextResponse.json(
        { success: false, error: 'Application ID is required' },
        { status: 400, headers: CACHE_HEADERS }
      );
    }

    const { status, rejection_reason, approval_notes } = await request.json();
    const validStatuses = ['approved', 'rejected', 'reviewing'];

    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid status value' },
        { status: 400, headers: CACHE_HEADERS }
      );
    }

    const { data, error } = await supabase
      .from('applications')
      .update({
        status: status,
        rejection_reason: status === 'rejected' ? rejection_reason : null,
        approval_notes: status === 'approved' ? approval_notes : null,
        reviewed_at: new Date().toISOString(),
        reviewed_by: user.id,
      })
      .eq('id', applicationId)
      .select()
      .single();

    if (error) {
      console.error('Update application error:', error);
      return NextResponse.json(
        { success: false, error: 'Failed to update application' },
        { status: 500, headers: CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data,
        message: `Application ${status} successfully`,
      },
      { headers: CACHE_HEADERS }
    );

  } catch (error: any) {
    console.error('Update application error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Internal server error',
        code: 'INTERNAL_SERVER_ERROR',
      },
      { status: 500, headers: CACHE_HEADERS }
    );
  }
}