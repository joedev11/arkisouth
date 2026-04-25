import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "John Pawson",
  description: "John Pawson — Architect and Designer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-[#1a1a1a]">
        <Navigation />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
