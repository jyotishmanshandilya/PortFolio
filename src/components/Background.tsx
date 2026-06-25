"use client";

import { useEffect, useRef } from "react";

export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let t = 0;

    const resize = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type P = { x: number; y: number; vx: number; vy: number; life: number };
    const spawn = (): P => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      vx: 0,
      vy: 0,
      life: 0.5 + Math.random() * 0.5,
    });

    const isMobile = () => window.innerWidth < 768;
    const particles: P[] = Array.from({ length: 500 }, spawn);

    const draw = () => {
      const W = c.width, H = c.height;
      const mobile = isMobile();
      ctx.fillStyle = mobile ? "rgba(0,0,0,0.22)" : "rgba(0,0,0,0.18)";
      ctx.fillRect(0, 0, W, H);

      for (const p of particles) {
        const angle =
          Math.sin(p.x / 160 + t) * Math.PI * 2 +
          Math.cos(p.y / 160 - t * 0.65) * Math.PI;
        p.vx = p.vx * 0.93 + Math.cos(angle) * 0.35;
        p.vy = p.vy * 0.93 + Math.sin(angle) * 0.35;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.003;

        if (p.life <= 0 || p.x < -20 || p.x > W + 20 || p.y < -20 || p.y > H + 20) {
          Object.assign(p, spawn());
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(90,90,90,${p.life * (mobile ? 0.12 : 0.153)})`;
        ctx.fill();
      }

      t += 0.004;
      raf = requestAnimationFrame(draw);
    };

    // fill black first frame so there's no flash
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, c.width, c.height);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="fixed inset-0 z-0 w-full h-full"
      aria-hidden
    />
  );
}
