import type { Metadata } from "next";
import { Noto_Serif_Ethiopic } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import { NoiseOverlay } from "@/components/ui/noise-overlay";

const notoSerifEthiopic = Noto_Serif_Ethiopic({
  subsets: ["latin"],
  variable: "--font-noto-serif-ethiopic",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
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
    <html lang="en" suppressHydrationWarning className="overflow-x-hidden">
      <body
        className={`${notoSerifEthiopic.variable} font-serif antialiased overflow-x-hidden`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <NoiseOverlay />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
