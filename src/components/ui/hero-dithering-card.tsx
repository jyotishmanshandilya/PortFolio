"use client";

import { useState, Suspense, lazy } from "react";
import ButtonWithIcon from "@/components/ui/button-with-icon";
import { Highlight } from "@/components/ui/hero-highlight";

const Dithering = lazy(() =>
  import("@paper-design/shaders-react").then((mod) => ({ default: mod.Dithering }))
);

export function HeroDitheringCard() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="relative overflow-hidden rounded-[48px] min-h-[600px] flex flex-col items-center justify-center"
        style={{
          background: "rgba(0,0,0,0.72)",
          backdropFilter: "blur(28px) saturate(1.4)",
          WebkitBackdropFilter: "blur(28px) saturate(1.4)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07), 0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        {/* Dithering texture */}
        <Suspense fallback={<div className="absolute inset-0" />}>
          <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.38] mix-blend-screen">
            <Dithering
              colorBack="#00000000"
              colorFront="#f08c00"
              shape="warp"
              type="4x4"
              speed={isHovered ? 0.55 : 0.15}
              className="size-full"
              minPixelRatio={1}
            />
          </div>
        </Suspense>

        {/* Content */}
        <div className="relative z-10 px-6 max-w-4xl mx-auto text-center flex flex-col items-center py-16">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-mono tracking-widest text-primary uppercase backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
            </span>
            Portfolio
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-sans text-on-surface tracking-tight leading-none mb-6">
            Jyotishman
            <br />
            <span className="text-primary">Shandilya</span>
          </h1>

          {/* Bio */}
          <p className="text-on-surface-variant text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            Software engineer and vibecoder building systems that scale fast and
            don&apos;t break. Checkout my reels on software engineering topics on{" "}
            <a
              href="https://instagram.com/jyoti_codes"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Highlight delay={0.6}>@jyoti_codes</Highlight>
            </a>
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <ButtonWithIcon
              label="Book a call"
              href="https://calendly.com/jyotishman-dev544/30min"
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
            />
            <ButtonWithIcon
              label="Projects"
              href="/projects"
              variant="outline"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
