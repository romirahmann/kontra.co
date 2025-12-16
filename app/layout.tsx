import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Konta",
  description:
    "Kontra Naratif. Web portal yang khusus menyajikan jurnalisme kritis, independen, dan investigatif dengan gaya yang segar dan relevan untuk generasi muda. Memberikan narasi tandingan terhadap isu sosial, politik, budaya, dan digital yang bias atau kurang dikupas di media lain. Menjadi platform opini, analisis dan jurnalisme data yang tegas, jujur, dan berani.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
