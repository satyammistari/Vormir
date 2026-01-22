import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { DM_Serif_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const downtownSerif = DM_Serif_Display({
  variable: "--font-downtown-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Vormir - Autonomous Meeting Manager",
  description: "Replace Managers and HR. Run meetings, track tasks, and drive momentum automatically—without human intervention.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${downtownSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
