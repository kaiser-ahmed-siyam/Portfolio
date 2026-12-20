import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollReveal } from "@/components/ScrollReveal";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument" });

export const metadata: Metadata = {
  title: "Kaiser Ahmed",
  description: "The portfolio of Kaiser Ahmed: statistics graduate, AI/ML engineer, and researcher.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} ${instrument.variable}`}>
        <ThemeProvider><ScrollReveal />{children}</ThemeProvider>
      </body>
    </html>
  );
}
