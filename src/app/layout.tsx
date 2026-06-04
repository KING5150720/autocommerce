import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoCommerce Network | Automated Revenue Platform",
  description: "The future of automated commerce. A self-sufficient marketplace network connecting distributors, vendors, and buyers. Zero manual work. Maximum revenue.",
  keywords: ["marketplace", "automation", "e-commerce", "dropshipping", "passive income", "vendor network"],
  openGraph: {
    title: "AutoCommerce Network",
    description: "Build your automated empire with our self-sufficient marketplace platform",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white antialiased">{children}</body>
    </html>
  );
}
