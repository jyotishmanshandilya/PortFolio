import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Ticker from "@/components/Ticker";
import Footer from "@/components/Footer";
import { GlobalHeroHighlight } from "@/components/ui/hero-highlight";
import { SpeedInsights } from "@vercel/speed-insights/next";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Jyotishman Shandilya",
  description:
    "Software Engineer building scalable systems and intuitive interfaces. Currently at Outcomes®. Sharing the journey at @jyoti_codes.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col text-on-surface antialiased font-sans bg-black">
        <GlobalHeroHighlight />
        <NavBar />
        <main className="relative z-[2] flex-1 pt-14">{children}</main>
        <Ticker />
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
