// src/proxy.ts
// HausLink — Route Protection Logic
// Imported by middleware.ts which re-exports it as the Next.js default

import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export const proxy = withAuth(
  function proxy(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    if (!token) return NextResponse.next();

    const role = token.role as string;
    const accountStatus = token.accountStatus as string;

    const isOnboarding = pathname.startsWith("/onboarding");
    const isApi = pathname.startsWith("/api");
    const isPublic =
      pathname === "/" ||
      pathname.startsWith("/properties") ||
      pathname.startsWith("/about") ||
      pathname.startsWith("/contact") ||
      pathname.startsWith("/pricing") ||
      pathname.startsWith("/terms") ||
      pathname.startsWith("/privacy") ||
      pathname.startsWith("/help");

    // ── Redirect pending_payment users to billing ────────
    if (
      accountStatus === "pending_payment" &&
      !isOnboarding &&
      !isApi &&
      !isPublic
    ) {
      return NextResponse.redirect(
        new URL(`/onboarding/payment?role=${role}`, req.url)
      );
    }

    // ── Redirect pending_approval landlords ──────────────
    if (
      accountStatus === "pending_approval" &&
      !isOnboarding &&
      !isApi &&
      !isPublic
    ) {
      return NextResponse.redirect(new URL("/onboarding/pending", req.url));
    }

    // ── Role-based access control ────────────────────────
    if (role === "tenant" && pathname.startsWith("/landlord")) {
      return NextResponse.redirect(new URL("/tenant", req.url));
    }
    if (role === "tenant" && pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
    if (role === "landlord" && pathname.startsWith("/tenant")) {
      return NextResponse.redirect(new URL("/landlord", req.url));
    }
    if (role === "landlord" && pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
    if (role !== "admin" && pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }

    // ── /dashboard → correct role dashboard ─────────────
    if (pathname === "/dashboard") {
      if (role === "tenant") return NextResponse.redirect(new URL("/tenant", req.url));
      if (role === "landlord") return NextResponse.redirect(new URL("/landlord", req.url));
      if (role === "admin") return NextResponse.redirect(new URL("/admin", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        const publicRoutes = [
          "/",
          "/login",
          "/register",
          "/forgot-password",
          "/reset-password",
          "/verify-email",
          "/properties",
          "/about",
          "/contact",
          "/pricing",
          "/terms",
          "/privacy",
          "/help",
          "/unauthorized",
          "/site-status",
          "/api/auth",
          "/api/og",
        ];

        const isPublic = publicRoutes.some(
          (route) => pathname === route || pathname.startsWith(route)
        );

        if (isPublic) return true;
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
