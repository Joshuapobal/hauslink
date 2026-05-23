// src/types/next-auth.d.ts
// HausLink — NextAuth TypeScript Type Extensions
// Adds role, accountStatus, firstName, lastName to session & JWT

import NextAuth, { DefaultSession, DefaultUser } from "next-auth";
import { JWT, DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "tenant" | "landlord" | "admin";
      firstName: string;
      lastName: string;
      accountStatus:
        | "pending_payment"
        | "pending_approval"
        | "active"
        | "suspended"
        | "deleted";
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: string;
    role: "tenant" | "landlord" | "admin";
    firstName: string;
    lastName: string;
    accountStatus:
      | "pending_payment"
      | "pending_approval"
      | "active"
      | "suspended"
      | "deleted";
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: string;
    role: "tenant" | "landlord" | "admin";
    firstName: string;
    lastName: string;
    accountStatus:
      | "pending_payment"
      | "pending_approval"
      | "active"
      | "suspended"
      | "deleted";
  }
}
