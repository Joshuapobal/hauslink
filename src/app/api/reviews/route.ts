/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

// GET /api/reviews - Get reviews for landlord's properties
export async function GET(request: NextRequest) {
    try {
          const user = await getAuthenticatedUser(request);

      if (!user || (user.role !== 'landlord' && user.role !== 'admin')) {
              return NextResponse.json(
                { success: false, error: 'Unauthorized' },
                { status: 401 }
                      );
      }

      const { data, error } = await supabase
            .from('reviews')
            .select(`
                    *,
                            reviewer:profiles!reviews_reviewer_id_fkey(
                                      id,
                                                full_name,
                                                          avatar_url
                                                                  ),
                                                                          property:properties(
                                                                                    id,
                                                                                              name,
                                                                                                        location
                                                                                                                ),
                                                                                                                        tenancy:tenant_agreements(
                                                                                                                                  id,
                                                                                                                                            start_date,
                                                                                                                                                      end_date
                                                                                                                                                              )
                                                                                                                                                                    `)
            .eq('property.landlord_id', user.id)
            .order('created_at', { ascending: false });

      if (error) throw error;

      // Calculate average ratings
      const avgRating = data.reduce((sum: number, r: any) => sum + r.rating, 0) / data.length;
          const avgCleanliness = data.reduce((sum: number, r: any) => sum + r.cleanliness_rating, 0) / data.length;
          const avgCommunication = data.reduce((sum: number, r: any) => sum + r.communication_rating, 0) / data.length;
          const avgMaintenance = data.reduce((sum: number, r: any) => sum + r.maintenance_rating, 0) / data.length;
          const avgValue = data.reduce((sum: number, r: any) => sum + r.value_rating, 0) / data.length;

      return NextResponse.json({
              success: true,
              data,
              summary: {
                        total_reviews: data.length,
                        average_rating: avgRating,
                        average_cleanliness: avgCleanliness,
                        average_communication: avgCommunication,
                        average_maintenance: avgMaintenance,
                        average_value: avgValue,
              },
      });
    } catch (error: any) {
          return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
                );
    }
}

// PUT /api/reviews - Respond to a review (id passed in request body)
export async function PUT(request: NextRequest) {
    try {
          const user = await getAuthenticatedUser(request);

      if (!user || user.role !== 'landlord') {
              return NextResponse.json(
                { success: false, error: 'Only landlords can respond to reviews' },
                { status: 403 }
                      );
      }

      const { id, response } = await request.json();

      const { data, error } = await supabase
            .from('reviews')
            .update({
                      landlord_response: response,
                      landlord_response_at: new Date(),
            })
            .eq('id', id)
            .select()
            .single();

      if (error) throw error;

      return NextResponse.json({ success: true, data });
    } catch (error: any) {
          return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
                );
    }
}
