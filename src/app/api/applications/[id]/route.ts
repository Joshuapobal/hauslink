/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getAuthenticatedUser } from '@/lib/utils/cookies';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

// PUT /api/applications/[id] - Update application status
export async function PUT(
    request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
  ) {
    try {
          const user = await getAuthenticatedUser(request);

      if (!user || (user.role !== 'landlord' && user.role !== 'admin')) {
              return NextResponse.json(
                { success: false, error: 'Unauthorized' },
                { status: 403 }
                      );
      }

      const { id } = await params;
          const updates = await request.json();

      const { data, error } = await supabase
            .from('maintenance_requests')
            .update({
                      ...updates,
                      updated_at: new Date()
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
