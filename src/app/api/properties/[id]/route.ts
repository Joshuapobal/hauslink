/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/properties/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getAuthenticatedUser } from "@/lib/utils/cookies";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

// ============================================
// GET - Fetch single property
// ============================================
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const user = await getAuthenticatedUser(request);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: property, error } = await supabase
      .from("properties")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !property) {
      return NextResponse.json(
        { error: "Property not found" },
        { status: 404 },
      );
    }

    // Check ownership
    if (property.landlord_id !== user.id && user.role !== "admin") {
      return NextResponse.json(
        { error: "You do not have permission to edit this property" },
        { status: 403 },
      );
    }

    return NextResponse.json({ property });
  } catch (error: any) {
    console.error("GET error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch property" },
      { status: 500 },
    );
  }
}

// ============================================
// PUT - Update property
// ============================================
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const user = await getAuthenticatedUser(request);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify ownership
    const { data: existingProperty, error: checkError } = await supabase
      .from("properties")
      .select("landlord_id")
      .eq("id", id)
      .single();

    if (checkError || !existingProperty) {
      return NextResponse.json(
        { error: "Property not found" },
        { status: 404 },
      );
    }

    if (existingProperty.landlord_id !== user.id && user.role !== "admin") {
      return NextResponse.json(
        { error: "You do not own this property" },
        { status: 403 },
      );
    }

    const body = await request.json();

    console.log("Received update data:", body);

    // Prepare update data - ONLY include fields that exist in your table
    const updateData: any = {};

    // Only add fields that are present in the request
    if (body.name !== undefined) updateData.name = body.name;
    if (body.description !== undefined)
      updateData.description = body.description;
    if (body.property_type !== undefined)
      updateData.property_type = body.property_type;
    if (body.country !== undefined) updateData.country = body.country;
    if (body.city !== undefined) updateData.city = body.city;
    if (body.district !== undefined) updateData.district = body.district;
    if (body.sector !== undefined) updateData.sector = body.sector;
    if (body.street !== undefined) updateData.street = body.street;
    if (body.plot_number !== undefined)
      updateData.plot_number = body.plot_number;
    if (body.latitude !== undefined)
      updateData.latitude = body.latitude ? parseFloat(body.latitude) : null;
    if (body.longitude !== undefined)
      updateData.longitude = body.longitude ? parseFloat(body.longitude) : null;
    if (body.google_maps_url !== undefined)
      updateData.google_maps_url = body.google_maps_url;
    if (body.nearby_landmarks !== undefined)
      updateData.nearby_landmarks = body.nearby_landmarks;
    if (body.total_units !== undefined)
      updateData.total_units = body.total_units
        ? parseInt(body.total_units)
        : 1;
    if (body.total_floors !== undefined)
      updateData.total_floors = body.total_floors
        ? parseInt(body.total_floors)
        : 1;
    if (body.year_built !== undefined)
      updateData.year_built = body.year_built
        ? parseInt(body.year_built)
        : null;
    if (body.parking_spots !== undefined)
      updateData.parking_spots = body.parking_spots
        ? parseInt(body.parking_spots)
        : 0;
    if (body.has_elevator !== undefined)
      updateData.has_elevator = body.has_elevator;
    if (body.has_generator !== undefined)
      updateData.has_generator = body.has_generator;
    if (body.has_security !== undefined)
      updateData.has_security = body.has_security;
    if (body.has_water_tank !== undefined)
      updateData.has_water_tank = body.has_water_tank;
    if (body.is_published !== undefined)
      updateData.is_published = body.is_published;
    if (body.is_featured !== undefined)
      updateData.is_featured = body.is_featured;
    if (body.amenities !== undefined) updateData.amenities = body.amenities;

    updateData.updated_at = new Date().toISOString();

    console.log("Sending update to Supabase:", updateData);

    // Update the property
    const { data, error: updateError } = await supabase
      .from("properties")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      console.error("Update error:", updateError);
      return NextResponse.json(
        { error: updateError.message, details: updateError },
        { status: 400 },
      );
    }

    console.log("Update successful:", data);

    return NextResponse.json({
      success: true,
      property: data,
      message: "Property updated successfully",
    });
  } catch (error: any) {
    console.error("PUT error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update property" },
      { status: 500 },
    );
  }
}

// ============================================
// DELETE - Delete property
// ============================================
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const user = await getAuthenticatedUser(request);

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Verify ownership
    const { data: existingProperty, error: checkError } = await supabase
      .from("properties")
      .select("landlord_id")
      .eq("id", id)
      .single();

    if (checkError || !existingProperty) {
      return NextResponse.json(
        { error: "Property not found" },
        { status: 404 },
      );
    }

    if (existingProperty.landlord_id !== user.id && user.role !== "admin") {
      return NextResponse.json(
        { error: "You do not own this property" },
        { status: 403 },
      );
    }

    const { error: deleteError } = await supabase
      .from("properties")
      .delete()
      .eq("id", id);

    if (deleteError) {
      console.error("Delete error:", deleteError);
      return NextResponse.json({ error: deleteError.message }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: "Property deleted successfully",
    });
  } catch (error: any) {
    console.error("DELETE error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete property" },
      { status: 500 },
    );
  }
}
