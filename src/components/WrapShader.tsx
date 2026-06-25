"use client";

import React, { useEffect, useRef, useState } from "react";

// ─── V1: Grid Warp ────────────────────────────────────────────────────────────
function GridWarp() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let raf: number; let t = 0;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);
    const draw = () => {
      const W = c.width, H = c.height;
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      const COLS = 22, ROWS = 16;
      const cw = W / COLS, ch = H / ROWS;
      const pts = Array.from({ length: (COLS + 1) * (ROWS + 1) }, (_, k) => {
        const i = k % (COLS + 1), j = Math.floor(k / (COLS + 1));
        return {
          x: i * cw + Math.sin(j * 0.45 + t + i * 0.28) * 20,
          y: j * ch + Math.cos(i * 0.4 + t * 0.9 + j * 0.35) * 14,
        };
      });
      ctx.lineWidth = 0.6;
      for (let j = 0; j <= ROWS; j++) {
        ctx.beginPath();
        for (let i = 0; i <= COLS; i++) {
          const p = pts[j * (COLS + 1) + i];
          i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = `rgba(255,255,255,${0.08 + 0.08 * Math.sin(j / ROWS * Math.PI)})`;
        ctx.stroke();
      }
      for (let i = 0; i <= COLS; i++) {
        ctx.beginPath();
        for (let j = 0; j <= ROWS; j++) {
          const p = pts[j * (COLS + 1) + i];
          j === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = `rgba(255,255,255,${0.06 + 0.06 * Math.sin(i / COLS * Math.PI)})`;
        ctx.stroke();
      }
      t += 0.006; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} className="w-full h-full" />;
}

// ─── V2: Particle Flow Field ──────────────────────────────────────────────────
function ParticleFlow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let raf: number; let t = 0;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);
    type P = { x: number; y: number; vx: number; vy: number; life: number };
    let particles: P[] = [];
    const spawn = () => ({ x: Math.random() * c.width, y: Math.random() * c.height, vx: 0, vy: 0, life: 0.6 + Math.random() * 0.4 });
    for (let i = 0; i < 400; i++) particles.push(spawn());
    const draw = () => {
      const W = c.width, H = c.height;
      ctx.fillStyle = "rgba(0,0,0,0.1)"; ctx.fillRect(0, 0, W, H);
      particles.forEach(p => {
        const angle = Math.sin(p.x / 140 + t) * Math.PI * 2 + Math.cos(p.y / 140 - t * 0.6) * Math.PI;
        p.vx = p.vx * 0.92 + Math.cos(angle) * 0.4;
        p.vy = p.vy * 0.92 + Math.sin(angle) * 0.4;
        p.x += p.vx; p.y += p.vy; p.life -= 0.004;
        if (p.life <= 0 || p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) Object.assign(p, spawn());
        ctx.beginPath(); ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,200,200,${p.life * 0.55})`; ctx.fill();
      });
      t += 0.005; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} className="w-full h-full" />;
}

// ─── V3: Radial Pulse ─────────────────────────────────────────────────────────
function RadialPulse() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let raf: number; let t = 0;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);
    const NUM = 10;
    const draw = () => {
      const W = c.width, H = c.height;
      const cx = W / 2, cy = H / 2;
      const maxR = Math.sqrt(cx * cx + cy * cy);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < NUM; i++) {
        const phase = (i / NUM) * Math.PI * 2;
        const baseR = ((t * 0.3 + i / NUM) % 1) * maxR;
        const alpha = (1 - baseR / maxR) * 0.35;
        ctx.beginPath(); ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${alpha})`; ctx.lineWidth = 1; ctx.stroke();
        // inner glow ring
        const r2 = baseR * 0.6 + Math.sin(t + phase) * 20;
        ctx.beginPath(); ctx.arc(cx, cy, Math.max(0, r2), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(180,180,180,${alpha * 0.5})`; ctx.lineWidth = 0.5; ctx.stroke();
      }
      // center glow
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80);
      grad.addColorStop(0, `rgba(255,255,255,${0.06 + 0.04 * Math.sin(t * 2)})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy, 80, 0, Math.PI * 2); ctx.fill();
      t += 0.012; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} className="w-full h-full" />;
}

// ─── V4: Dot Matrix ───────────────────────────────────────────────────────────
function DotMatrix() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let raf: number; let t = 0;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);
    const GAP = 26;
    const draw = () => {
      const W = c.width, H = c.height;
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
      const cols = Math.ceil(W / GAP) + 2, rows = Math.ceil(H / GAP) + 2;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * GAP - GAP / 2, y = j * GAP - GAP / 2;
          const dx = x - W / 2, dy = y - H / 2;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const wave = Math.sin(dist / 70 - t * 2.5 + Math.atan2(dy, dx) * 0.3) * 0.5 + 0.5;
          const r = 0.8 + wave * 3.2;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${0.05 + wave * 0.55})`; ctx.fill();
        }
      }
      t += 0.018; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} className="w-full h-full" />;
}

// ─── V5: Aurora Bands ─────────────────────────────────────────────────────────
function AuroraBands() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let raf: number; let t = 0;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);
    const LINES = 14;
    const draw = () => {
      const W = c.width, H = c.height;
      ctx.fillStyle = "rgba(0,0,0,0.06)"; ctx.fillRect(0, 0, W, H);
      for (let l = 0; l < LINES; l++) {
        const phase = (l / LINES) * Math.PI * 2;
        const yMid = H * 0.1 + (H * 0.8 * l) / LINES;
        const amp = 30 + Math.sin(t * 0.6 + phase) * 20;
        const alpha = 0.025 + Math.abs(Math.sin(t * 0.4 + phase)) * 0.04;
        ctx.beginPath(); ctx.moveTo(0, yMid);
        for (let x = 0; x <= W; x += 3) {
          const y = yMid
            + Math.sin(x / 200 + t * 0.9 + phase) * amp
            + Math.sin(x / 90 + t * 1.4 + phase * 1.5) * amp * 0.4;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(220,220,220,${alpha})`; ctx.lineWidth = 1.5; ctx.stroke();
      }
      // bright center stripe
      const grad = ctx.createLinearGradient(0, H * 0.4, 0, H * 0.6);
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(0.5, `rgba(255,255,255,${0.012 + 0.008 * Math.sin(t)})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
      t += 0.007; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return <canvas ref={ref} className="w-full h-full" />;
}

// ─── Variation registry ───────────────────────────────────────────────────────
const VARIATIONS = [
  { id: 1, label: "Grid Warp",      Component: GridWarp     },
  { id: 2, label: "Particle Flow",  Component: ParticleFlow  },
  { id: 3, label: "Radial Pulse",   Component: RadialPulse   },
  { id: 4, label: "Dot Matrix",     Component: DotMatrix     },
  { id: 5, label: "Aurora Bands",   Component: AuroraBands   },
];

// ─── Thumbnail ────────────────────────────────────────────────────────────────
function Thumb({ Component, selected, onClick, index }: {
  Component: () => React.ReactElement;
  selected: boolean;
  onClick: () => void;
  index: number;
}) {
  const W = 96, H = 64, SCALE = 0.1;
  return (
    <button
      onClick={onClick}
      className={`relative shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
        selected ? "border-white shadow-[0_0_12px_rgba(255,255,255,0.25)]" : "border-white/10 hover:border-white/30"
      }`}
      style={{ width: W, height: H }}
    >
      <div
        style={{
          transform: `scale(${SCALE})`,
          transformOrigin: "top left",
          width: W / SCALE,
          height: H / SCALE,
          pointerEvents: "none",
        }}
      >
        <Component />
      </div>
      <span className="absolute bottom-1 right-1.5 font-mono text-[9px] text-white/40">{index}</span>
    </button>
  );
}

// ─── Main showcase ────────────────────────────────────────────────────────────
export default function WrapShader() {
  const [selected, setSelected] = useState(1);
  const Active = VARIATIONS.find(v => v.id === selected)!.Component;

  return (
    <div className="relative flex flex-col md:flex-row w-full h-full min-h-screen bg-black overflow-hidden">

      {/* Mobile: top horizontal row */}
      <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-white/10 overflow-x-auto shrink-0 no-scrollbar">
        {VARIATIONS.map(({ id, Component }) => (
          <Thumb key={id} Component={Component} selected={selected === id} onClick={() => setSelected(id)} index={id} />
        ))}
      </div>

      {/* Main stage */}
      <div className="flex-1 relative">
        <Active />
      </div>

      {/* Desktop: right sidebar */}
      <div className="hidden md:flex flex-col items-center gap-4 px-3 py-6 border-l border-white/10 shrink-0">
        {VARIATIONS.map(({ id, Component }) => (
          <Thumb key={id} Component={Component} selected={selected === id} onClick={() => setSelected(id)} index={id} />
        ))}
      </div>

    </div>
  );
}
