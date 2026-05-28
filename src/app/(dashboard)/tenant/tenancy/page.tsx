/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { supabaseClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

// ─── Helper Components (keep your existing UI components) ────────────────────
// ... (keep all your helper components: PaymentBadge, StatusBadge, etc.)

// ─── Main Component ─────────────────────────────────────────────────────────
export default function TenantTenancyPage() {
  const [loading, setLoading] = useState(true);
  const [activeAgreement, setActiveAgreement] = useState<any>(null);
  const [paymentSchedules, setPaymentSchedules] = useState<any[]>([]);
  const [maintenanceRequests, setMaintenanceRequests] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = supabaseClient();
  useEffect(() => {
    fetchTenancyData();
  }, []);

  async function fetchTenancyData() {
    try {
      setLoading(true);
      setError(null);

      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        router.push("/login");
        return;
      }

      // Fetch user profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      
      if (profileData?.role !== "tenant") {
        router.push("/dashboard");
        return;
      }
      setProfile(profileData);

      // Fetch active tenant agreement
      const { data: agreement, error: agreementError } = await supabase
        .from("tenant_agreements")
        .select(`
          id,
          start_date,
          end_date,
          status,
          rent_amount,
          deposit_amount,
          payment_due_day,
          unit:units(
            id,
            unit_number,
            bedrooms,
            bathrooms,
            square_meters,
            property:properties(
              id,
              name,
              city,
              district,
              landlord:profiles!properties_landlord_id_fkey(
                id,
                full_name,
                email,
                phone_number,
                avatar_url
              )
            )
          )
        `)
        .eq("tenant_id", user.id)
        .eq("status", "active")
        .maybeSingle();

      if (agreementError) throw agreementError;
      
      if (!agreement) {
        setActiveAgreement(null);
        setLoading(false);
        return;
      }

      // Process the nested data
      const unit = agreement.unit as any;
      const property = unit?.property as any;
      const landlord = property?.landlord as any[];
      
      setActiveAgreement({
        ...agreement,
        unit: {
          ...unit,
          property: {
            ...property,
            landlord: landlord?.[0] || null
          }
        }
      });

      // Fetch payment schedules
      const { data: payments } = await supabase
        .from("payment_schedules")
        .select(`
          id,
          due_date,
          amount_due,
          status,
          payments(
            id,
            amount_paid,
            paid_at,
            payment_method,
            transaction_ref
          )
        `)
        .eq("agreement_id", agreement.id)
        .order("due_date", { ascending: true });

      if (payments) setPaymentSchedules(payments);

      // Fetch maintenance requests
      const { data: maintenance } = await supabase
        .from("maintenance_requests")
        .select("*")
        .eq("tenant_id", user.id)
        .eq("unit_id", agreement.unit_id)
        .order("created_at", { ascending: false });

      if (maintenance) setMaintenanceRequests(maintenance);

    } catch (err: any) {
      console.error("Error fetching tenancy data:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="p-6 lg:p-8 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 lg:p-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-red-600">Error: {error}</p>
          <button onClick={fetchTenancyData} className="mt-2 text-indigo-600">Try Again</button>
        </div>
      </div>
    );
  }

  if (!activeAgreement) {
    return <NoTenancyState />;
  }

  // Calculate lease progress
  const startDate = new Date(activeAgreement.start_date);
  const endDate = new Date(activeAgreement.end_date);
  const today = new Date();
  const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.ceil((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const progressPercent = Math.min(100, Math.max(0, (daysPassed / totalDays) * 100));
  const daysRemaining = Math.max(0, Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));

  // Calculate payment stats
  const totalPaid = paymentSchedules
    .filter(p => p.status === "paid")
    .reduce((sum, p) => sum + Number(p.amount_due), 0);
  
  const totalRent = paymentSchedules.reduce((sum, p) => sum + Number(p.amount_due), 0);
  const remainingRent = totalRent - totalPaid;
  
  const nextPayment = paymentSchedules.find(p => p.status !== "paid");

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Renewal Banner - Only show if within 60 days of lease end */}
      {daysRemaining <= 60 && daysRemaining > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-amber-900">⚠️ Your lease ends in {daysRemaining} days</p>
            <p className="text-xs text-amber-700">Would you like to discuss renewal options?</p>
          </div>
          <Link href="/tenant/messages" className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">
            Contact Landlord
          </Link>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tenancy</h1>
          <p className="text-sm text-gray-500 mt-0.5">Your current active lease details</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/tenant/maintenance/new" className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            </svg>
            Report Issue
          </Link>
          <Link href={`/tenant/messages?landlord=${activeAgreement.unit?.property?.landlord?.id}`} className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Message Landlord
          </Link>
        </div>
      </div>

      {/* Property Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" style={{ borderLeft: "6px solid #22c55e" }}>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="w-full h-[150px] bg-indigo-50 rounded-xl flex items-center justify-center border border-indigo-100">
                <svg className="h-16 w-16 text-indigo-200" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900">{activeAgreement.unit?.property?.name || "Property"}</h2>
              <p className="text-sm text-gray-500">📍 {activeAgreement.unit?.property?.city}, {activeAgreement.unit?.property?.district || ""}</p>
              <div className="flex items-center gap-5 text-sm text-gray-600">
                <span>🛏 {activeAgreement.unit?.bedrooms || 0} beds</span>
                <span>🚿 {activeAgreement.unit?.bathrooms || 0} baths</span>
                <span>📐 {activeAgreement.unit?.square_meters || 0} sqm</span>
                <span>🔢 Unit {activeAgreement.unit?.unit_number}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <p className="text-xs text-gray-400 font-medium">Lease Start</p>
                <p className="text-sm font-bold text-gray-900">{new Date(activeAgreement.start_date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Lease End</p>
                <p className="text-sm font-bold text-gray-900">{new Date(activeAgreement.end_date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Monthly Rent</p>
                <p className="text-sm font-bold text-green-600">RWF {Number(activeAgreement.rent_amount).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Security Deposit</p>
                <p className="text-sm font-bold text-gray-900">RWF {Number(activeAgreement.deposit_amount || 0).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Rent Due Day</p>
                <p className="text-sm font-bold text-gray-900">Day {activeAgreement.payment_due_day || 1} of each month</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Tenancy Ref</p>
                <p className="text-sm font-bold text-indigo-600">{activeAgreement.id.slice(0, 8).toUpperCase()}</p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-gray-700">Lease Progress</p>
              <p className="text-sm font-semibold text-amber-600">{daysRemaining} days remaining</p>
            </div>
            <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-indigo-600" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
              <span>📅 Started {new Date(activeAgreement.start_date).toLocaleDateString()}</span>
              <span>🏁 {Math.round(progressPercent)}% complete</span>
              <span>📅 Ends {new Date(activeAgreement.end_date).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900">Your Landlord</h3>
          <div className="flex flex-col items-center text-center gap-2">
            <div className="h-[70px] w-[70px] rounded-full bg-purple-500 flex items-center justify-center text-white text-2xl font-bold">
              {activeAgreement.unit?.property?.landlord?.full_name?.charAt(0) || "L"}
            </div>
            <div>
              <p className="font-bold text-gray-900">{activeAgreement.unit?.property?.landlord?.full_name || "Landlord"}</p>
              <p className="text-xs text-green-600 font-medium mt-0.5">Verified Landlord ✅</p>
            </div>
          </div>
          <div className="space-y-2">
            <Link href={`/tenant/messages?landlord=${activeAgreement.unit?.property?.landlord?.id}`} className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg">
              💬 Send Message
            </Link>
          </div>
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          <div className="bg-green-50 rounded-xl p-4 border border-white">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xl font-bold text-gray-900">RWF {totalPaid.toLocaleString()}</p>
                <p className="text-xs font-semibold text-gray-700 mt-0.5">Rent Paid</p>
                <p className="text-xs text-gray-500">{paymentSchedules.filter(p => p.status === "paid").length} payments made</p>
              </div>
              <div className="h-9 w-9 rounded-lg bg-green-100 flex items-center justify-center">💰</div>
            </div>
          </div>
          <div className="bg-blue-50 rounded-xl p-4 border border-white">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xl font-bold text-gray-900">{nextPayment ? new Date(nextPayment.due_date).toLocaleDateString() : "N/A"}</p>
                <p className="text-xs font-semibold text-gray-700 mt-0.5">Next Payment Due</p>
                <p className="text-xs text-gray-500">RWF {nextPayment ? Number(nextPayment.amount_due).toLocaleString() : "0"}</p>
              </div>
              <div className="h-9 w-9 rounded-lg bg-blue-100 flex items-center justify-center">📅</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── No Tenancy State ─────────────────────────────────────────────────────────
function NoTenancyState() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Tenancy</h1>
        <p className="text-sm text-gray-500 mt-0.5">Your current active lease details</p>
      </div>
      <div className="max-w-2xl mx-auto flex flex-col items-center text-center py-20">
        <div className="h-24 w-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          <svg className="h-12 w-12 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900">No Active Tenancy</h2>
        <p className="text-gray-500 mt-2">You do not have an active lease at this time.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 w-full max-w-md">
          <Link href="/properties" className="bg-white rounded-xl border border-gray-200 p-5 text-center hover:shadow-md transition-shadow">
            <p className="font-semibold text-gray-900 text-sm">🏠 Browse Properties</p>
            <p className="text-xs text-gray-500 mt-1">Find your next home</p>
          </Link>
          <Link href="/tenant/applications" className="bg-white rounded-xl border border-gray-200 p-5 text-center hover:shadow-md transition-shadow">
            <p className="font-semibold text-gray-900 text-sm">📋 My Applications</p>
            <p className="text-xs text-gray-500 mt-1">Check application status</p>
          </Link>
        </div>
      </div>
    </div>
  );
}