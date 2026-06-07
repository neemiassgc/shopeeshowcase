import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-core"
})

export const metadata: Metadata = {
  title: "Achadinhos em foco showcase",
  description: "Showcase para Achadinhos em Foco na Shopee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col justify-center">{children}</body>
    </html>
  );
}
