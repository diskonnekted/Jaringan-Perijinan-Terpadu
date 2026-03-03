import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "JITU - Jaringan Izin Terpadu",
  description:
    "Antarmuka web untuk JITU (Jaringan Izin Terpadu) Kabupaten Banjarnegara",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} antialiased bg-[#f3f4f6] text-[#171717]`}>
        {children}
      </body>
    </html>
  );
}
