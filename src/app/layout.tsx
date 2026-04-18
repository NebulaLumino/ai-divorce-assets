import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Divorce Assets",
  description: "AI-powered Divorce Assets",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}