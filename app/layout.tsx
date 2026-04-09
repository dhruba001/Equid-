import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300","400","500","600","700","800","900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Equid — Flawless Splits. Complete Finances.",
  description: "Track expenses, split bills with friends, manage income, and stay on top of your finances with Equid.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
