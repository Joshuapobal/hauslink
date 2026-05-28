"use client";

import { useState } from "react";
import Link from "next/link";

interface Unit {
  id: string;
  unit_number: string;
  floor_number: number | null;
  bedrooms: number;
  bathrooms: number;
  square_meters: number | null;
  rent_amount: number;
  deposit_amount: number | null;
  service_fee: number;
  is_available: boolean;
  is_occupied: boolean;
  available_from: string | null;
  features: string[];
  images: string[];
}

interface UnitsListProps {
  units: Unit[];
  propertyId: string;
}

function formatCurrency(amount: number) {
  return `RWF ${amount.toLocaleString()}`;
}

export default function UnitsList({ units, propertyId }: UnitsListProps) {
  const [deletingUnitId, setDeletingUnitId] = useState<string | null>(null);
  const [localUnits, setLocalUnits] = useState<Unit[]>(units);

  const handleDelete = async (unitId: string, unitNumber: string) => {
    if (!confirm(`Are you sure you want to delete Unit ${unitNumber}? This action cannot be undone.`)) {
      return;
    }

    setDeletingUnitId(unitId);

    try {
      const response = await fetch(`/api/units/${unitId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        // Remove the unit from local state
        setLocalUnits(prev => prev.filter(unit => unit.id !== unitId));
      } else {
        const error = await response.json();
        alert(`Failed to delete unit: ${error.error}`);
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("An error occurred while deleting the unit");
    } finally {
      setDeletingUnitId(null);
    }
  };

  if (localUnits.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="text-gray-400 text-5xl mb-4">🏠</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No units yet</h3>
        <p className="text-sm text-gray-500 mb-4">Add your first unit to start renting out this property.</p>
        <Link
          href={`/landlord/properties/${propertyId}/units/new`}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add First Unit
        </Link>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100">
      {localUnits.map((unit) => (
        <div key={unit.id} className="p-6 hover:bg-gray-50 transition-colors">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="text-base font-semibold text-gray-900">
                  Unit {unit.unit_number}
                </h3>
                {unit.floor_number && (
                  <span className="text-xs text-gray-500">Floor {unit.floor_number}</span>
                )}
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  unit.is_occupied
                    ? "bg-blue-100 text-blue-700"
                    : unit.is_available
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}>
                  {unit.is_occupied ? "Occupied" : unit.is_available ? "Available" : "Not Available"}
                </span>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                <div>
                  <p className="text-xs text-gray-400">Bedrooms</p>
                  <p className="text-sm font-medium text-gray-800">{unit.bedrooms}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Bathrooms</p>
                  <p className="text-sm font-medium text-gray-800">{unit.bathrooms}</p>
                </div>
                {unit.square_meters && (
                  <div>
                    <p className="text-xs text-gray-400">Size</p>
                    <p className="text-sm font-medium text-gray-800">{unit.square_meters} m²</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-gray-400">Rent</p>
                  <p className="text-sm font-bold text-green-600">{formatCurrency(unit.rent_amount)}</p>
                </div>
              </div>
              
              {unit.features && unit.features.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {unit.features.slice(0, 4).map((feature: string, index: number) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                      {feature}
                    </span>
                  ))}
                  {unit.features.length > 4 && (
                    <span className="text-xs text-gray-400">+{unit.features.length - 4} more</span>
                  )}
                </div>
              )}
            </div>
            
            <div className="flex gap-2 ml-4">
              <Link
                href={`/landlord/properties/${propertyId}/units/${unit.id}/edit`}
                className="px-3 py-1.5 text-xs font-semibold text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(unit.id, unit.unit_number)}
                disabled={deletingUnitId === unit.id}
                className="px-3 py-1.5 text-xs font-semibold text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50"
              >
                {deletingUnitId === unit.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}