"use client";

import { useMotionValue, motion, useMotionTemplate } from "framer-motion";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

const DOT_SIZE = "20px 20px";

const dotPattern = (color: string) => ({
  backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1px)`,
  backgroundSize: DOT_SIZE,
});

export function GlobalHeroHighlight() {
  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  return (
    <div aria-hidden className="fixed inset-0 z-[1] pointer-events-none">
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={dotPattern("rgb(50 50 58)")}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          ...dotPattern("rgb(240 140 0)"),
          WebkitMaskImage: useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`,
          maskImage: useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`,
        }}
      />
    </div>
  );
}

export function HeroHighlight({
  children,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    if (!currentTarget) return;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={cn("relative w-full group", containerClassName)}
      onMouseMove={handleMouseMove}
    >
      {/* subtle static dot grid */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={dotPattern("rgb(50 50 58)")}
      />

      {/* orange dot reveal that follows the cursor */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          ...dotPattern("rgb(240 140 0)"),
          WebkitMaskImage: useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`,
          maskImage: useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, black 0%, transparent 100%)`,
        }}
      />

      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}

export function Highlight({
  children,
  className,
  delay = 0.3,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      initial={{ backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={{ duration: 1.4, ease: "linear", delay }}
      style={{
        backgroundImage: "linear-gradient(to right, rgba(240,140,0,0.22), rgba(240,140,0,0.12))",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        display: "inline",
      }}
      className={cn(
        "relative inline-block pb-0.5 px-1 text-[#f08c00]",
        className,
      )}
    >
      {children}
    </motion.span>
  );
}
