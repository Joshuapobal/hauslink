// app/api/auth/register/route.ts
// HausLink — Registration API | AfriPrime Holdings Group Ltd

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      firstName,
      lastName,
      email,
      password,
      phone,
      whatsappNumber,
      role, // "tenant" | "landlord"
    } = body;

    // ── 1. Validate required fields ──────────────────────────
    if (!firstName || !lastName || !email || !password || !role) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (!["tenant", "landlord"].includes(role)) {
      return NextResponse.json(
        { error: "Invalid role. Must be tenant or landlord." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // ── 2. Check for existing user ───────────────────────────
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    // ── 3. Hash the password ─────────────────────────────────
    const passwordHash = await bcrypt.hash(password, 12);

    // ── 4. Map role to Prisma enum (lowercase, matches DB enum) ─
    const prismaRole = role.toLowerCase() as "tenant" | "landlord";

    // ── 5. Create the user ───────────────────────────────────
    const user = await prisma.user.create({
      data: {
        id: uuidv4(),
        role: prismaRole,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.toLowerCase().trim(),
        passwordHash,
        phone: phone?.trim() || null,
        whatsappNumber: whatsappNumber?.trim() || null,
        accountStatus: "pending_payment",
        subscriptionStatus: "free",
        nationalIdStatus: "not_uploaded",
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: true,
        accountStatus: true,
        createdAt: true,
      },
    });

    // ── 6. Create welcome notification ───────────────────────
    await prisma.notification.create({
      data: {
        userId: user.id,
        type: "system",
        title: "Welcome to HausLink! 🏠",
        body:
          prismaRole === "tenant"
            ? "Your account is created. Complete payment of RWF 5,000 to activate your account."
            : "Your account is created. Complete the one-time payment of RWF 10,000 to activate your landlord account.",
        linkUrl: "/dashboard/billing",
      },
    });

    // ── 7. Return success ────────────────────────────────────
    return NextResponse.json(
      {
        success: true,
        message:
          "Account created successfully. Please complete payment to activate.",
        user,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("HAUSLINK REGISTRATION ERROR:", error);

    if (
      error instanceof Error &&
      error.message.includes("Unique constraint")
    ) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        error: "Registration failed. Please try again.",
        detail:
          process.env.NODE_ENV === "development"
            ? error instanceof Error ? error.message : String(error)
            : undefined,
      },
      { status: 500 }
    );
  }
}
