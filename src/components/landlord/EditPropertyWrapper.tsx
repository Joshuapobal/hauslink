/* eslint-disable @typescript-eslint/no-explicit-any */
// components/landlord/EditPropertyWrapper.tsx
"use client";

import { useState, useEffect } from "react";
import EditPropertyForm from "./EditPropertyForm";
import Link from "next/link";

interface EditPropertyWrapperProps {
  propertyId: string;
}

export default function EditPropertyWrapper({
  propertyId,
}: EditPropertyWrapperProps) {
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await fetch(`/api/properties/${propertyId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load property");
        }

        setProperty(data.property);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [propertyId]);

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading property data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-2">⚠️ {error}</div>
        <Link
          href="/landlord/properties"
          className="text-indigo-600 hover:text-indigo-700"
        >
          ← Back to Properties
        </Link>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 mb-2">Property not found</div>
        <Link
          href="/landlord/properties"
          className="text-indigo-600 hover:text-indigo-700"
        >
          ← Back to Properties
        </Link>
      </div>
    );
  }

  return <EditPropertyForm property={property} propertyId={propertyId} />;
}
