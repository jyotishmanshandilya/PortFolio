"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });

export function GalaxyHeroBackground() {
  return (
    <>
      <Suspense fallback={null}>
        <Spline
          scene="https://prod.spline.design/us3ALejTXl6usHZ7/scene.splinecode"
          style={{ width: "100%", height: "100%", pointerEvents: "auto" }}
        />
      </Suspense>

      {/* Fade left edge so text is readable; fade bottom into page */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(to right, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 35%, transparent 60%),
            linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 60%, rgba(0,0,0,1) 100%)
          `,
        }}
      />
    </>
  );
}
