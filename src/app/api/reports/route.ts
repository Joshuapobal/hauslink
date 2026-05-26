/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getAuthenticatedUser } from "@/lib/utils/cookies";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

// ============================================
// TYPES
// ============================================

interface Expense {
  amount: number;
  category: string;
  expense_date: string;
  property_id?: string;
}

interface Payment {
  amount_paid: number;
  paid_at: string;
  payment_method: string;
}

interface Unit {
  id: string;
  is_occupied: boolean;
  property: {
    name: string;
    landlord_id: string;
  };
}

interface IncomeData {
  amount_paid: number;
  paid_at: string;
  payment_method: string;
}

interface ExpenseData {
  amount: number;
  category: string;
  expense_date: string;
  property_id?: string;
}

interface UnitData {
  id: string;
  is_occupied: boolean;
  property: {
    name: string;
    landlord_id: string;
  };
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function groupByMonth(
  data: any[],
  year: number,
  dateField: string = "paid_at",
) {
  const months = Array(12).fill(0);
  if (!data) return months;

  data.forEach((item) => {
    const date = new Date(item[dateField]);
    if (date.getFullYear() === year && !isNaN(date.getTime())) {
      months[date.getMonth()] += Number(item.amount_paid || item.amount || 0);
    }
  });
  return months;
}

function groupByPaymentMethod(data: IncomeData[]) {
  const methods: Record<string, number> = {};
  if (!data) return methods;

  data.forEach((payment) => {
    const method = payment.payment_method;
    methods[method] = (methods[method] || 0) + Number(payment.amount_paid || 0);
  });
  return methods;
}

function groupByCategory(data: ExpenseData[]) {
  const categories: Record<string, number> = {};
  if (!data) return categories;

  data.forEach((expense) => {
    const category = expense.category;
    categories[category] =
      (categories[category] || 0) + Number(expense.amount || 0);
  });
  return categories;
}

function groupByProperty(units: UnitData[]) {
  const properties: Record<string, { total: number; occupied: number }> = {};

  if (!units) return [];

  units.forEach((unit) => {
    const propName = unit.property?.name || "Unknown";
    if (!properties[propName]) {
      properties[propName] = { total: 0, occupied: 0 };
    }
    properties[propName].total++;
    if (unit.is_occupied) {
      properties[propName].occupied++;
    }
  });

  return Object.entries(properties).map(([name, data]) => ({
    name,
    total: data.total,
    occupied: data.occupied,
    rate: data.total > 0 ? (data.occupied / data.total) * 100 : 0,
  }));
}

// ============================================
// GET /api/reports - Generate reports (Landlord only)
// ============================================

export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);

    if (!user || (user.role !== "landlord" && user.role !== "admin")) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type"); // income, expenses, occupancy, maintenance
    const propertyId = searchParams.get("property_id");
    const year = parseInt(
      searchParams.get("year") || new Date().getFullYear().toString(),
    );

    let reportData = {};

    switch (type) {
      case "income": {
        const { data: incomeData } = await supabase
          .from("payments")
          .select("amount_paid, paid_at, payment_method")
          .eq("tenant_agreements.landlord_id", user.id)
          .eq("status", "paid")
          .gte("paid_at", `${year}-01-01`)
          .lte("paid_at", `${year}-12-31`);

        const typedIncomeData = (incomeData || []) as IncomeData[];

        reportData = {
          type: "income",
          year,
          total: typedIncomeData.reduce(
            (sum, p) => sum + Number(p.amount_paid || 0),
            0,
          ),
          byMonth: groupByMonth(typedIncomeData, year, "paid_at"),
          byMethod: groupByPaymentMethod(typedIncomeData),
        };
        break;
      }

      case "expenses": {
        const { data: expensesData } = await supabase
          .from("property_expenses")
          .select("amount, category, expense_date, property_id")
          .eq("landlord_id", user.id)
          .gte("expense_date", `${year}-01-01`)
          .lte("expense_date", `${year}-12-31`);

        let filteredExpenses = (expensesData || []) as ExpenseData[];

        if (propertyId) {
          filteredExpenses = filteredExpenses.filter(
            (e) => e.property_id === propertyId,
          );
        }

        reportData = {
          type: "expenses",
          year,
          total: filteredExpenses.reduce(
            (sum, e) => sum + Number(e.amount || 0),
            0,
          ),
          byCategory: groupByCategory(filteredExpenses),
          byMonth: groupByMonth(filteredExpenses, year, "expense_date"),
        };
        break;
      }

      case "occupancy": {
        const { data: unitsData } = await supabase
          .from("units")
          .select(
            `
            id,
            is_occupied,
            property:properties!inner(
              name,
              landlord_id
            )
          `,
          )
          .eq("property.landlord_id", user.id);

        // Cast the data to the correct type
        const typedUnitsData = (unitsData || []) as unknown as UnitData[];

        const total = typedUnitsData.length;
        const occupied = typedUnitsData.filter(
          (u) => u.is_occupied === true,
        ).length;

        reportData = {
          type: "occupancy",
          total_units: total,
          occupied_units: occupied,
          vacant_units: total - occupied,
          occupancy_rate: total > 0 ? (occupied / total) * 100 : 0,
          by_property: groupByProperty(typedUnitsData),
        };
        break;
      }

      default:
        reportData = {
          message: "Specify report type: income, expenses, or occupancy",
          available_types: ["income", "expenses", "occupancy"],
        };
    }

    return NextResponse.json({ success: true, data: reportData });
  } catch (error: any) {
    console.error("Report generation error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to generate report" },
      { status: 500 },
    );
  }
}
