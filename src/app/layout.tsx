import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/auth/SessionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HausLink — Smart Property Management",
  description:
    "Find homes, manage properties and collect rent across East Africa. HausLink connects landlords and tenants through one simple platform.",
  metadataBase: new URL("https://hauselink.com"),
  openGraph: {
    title: "HausLink — Smart Property Management",
    description:
      "Find homes, manage properties and collect rent across East Africa. HausLink connects landlords and tenants through one simple platform.",
    url: "https://hauselink.com",
    siteName: "HausLink",
    images: [
      {
        url: "/images/hauslink-logo.png",
        width: 1200,
        height: 630,
        alt: "HausLink — Smart Property Management",
      },
    ],
    locale: "en_RW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HausLink — Smart Property Management",
    description:
      "Find homes, manage properties and collect rent across East Africa.",
    images: ["/images/hauslink-logo.png"],
  },
  icons: {
    icon: "/images/hauslink-logo.png",
    shortcut: "/images/hauslink-logo.png",
    apple: "/images/hauslink-logo.png",
  },
  keywords: [
    "property management Rwanda",
    "rent houses Kigali",
    "landlord tenant platform Africa",
    "mobile money rent payment",
    "HausLink",
    "hauselink",
    "property rental East Africa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
          <SessionProvider>{children}</SessionProvider>
        </body>
    </html>
  );
}
