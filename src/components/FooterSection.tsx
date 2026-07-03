"use client";

import { usePathname } from "next/navigation";
import Ticker from "@/components/Ticker";
import Footer from "@/components/Footer";

export default function FooterSection() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <>
      <Ticker />
      <Footer />
    </>
  );
}
