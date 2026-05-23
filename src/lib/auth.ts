// src/lib/auth.ts
// HausLink — NextAuth v4 Configuration
// CredentialsProvider — bcrypt verify — JWT with role — redirect by role + accountStatus

import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  // —— Session strategy ————————————————————————————————————
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // —— JWT secret ——————————————————————————————————————————
  secret: process.env.NEXTAUTH_SECRET,

  // —— Custom pages ————————————————————————————————————————
  pages: {
    signIn: "/login",
    error: "/login",
    newUser: "/onboarding/payment",
  },

  // —— Providers ———————————————————————————————————————————
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required.");
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email.toLowerCase().trim() },
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            passwordHash: true,
            role: true,
            accountStatus: true,
          },
        });

        if (!user) {
          throw new Error("No account found with this email address.");
        }

        const isValidPassword = await bcrypt.compare(
          credentials.password,
          user.passwordHash
        );

        if (!isValidPassword) {
          throw new Error("Incorrect password. Please try again.");
        }

        if (user.accountStatus === "suspended") {
          throw new Error(
            "Your account has been suspended. Contact support at support@hauselink.com"
          );
        }

        if (user.accountStatus === "deleted") {
          throw new Error("This account no longer exists.");
        }

        return {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          accountStatus: user.accountStatus,
          name: `${user.firstName} ${user.lastName}`,
        };
      },
    }),
  ],

  // —— Callbacks ———————————————————————————————————————————
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.accountStatus = user.accountStatus;
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.firstName = token.firstName;
        session.user.lastName = token.lastName;
        session.user.accountStatus = token.accountStatus;
      }
      return session;
    },

    async redirect({ url, baseUrl }) {
      if (url.startsWith(baseUrl)) return url;
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      return baseUrl;
    },
  },
};
