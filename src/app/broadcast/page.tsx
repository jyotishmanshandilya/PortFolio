import Image from "next/image";
import Link from "next/link";

const reels = [
  {
    id: "01",
    label: "01_SYSTEM_SETUP",
    description: "Developer workstation walkthrough",
    gradient: "from-violet-950/80 via-zinc-900 to-zinc-950",
    offset: "mt-0",
  },
  {
    id: "02",
    label: "02_CODE_PATTERNS",
    description: "Clean architecture deep dive",
    gradient: "from-emerald-950/60 via-zinc-900 to-zinc-950",
    offset: "mt-24",
  },
  {
    id: "03",
    label: "03_LATE_NIGHT_BUILD",
    description: "Building from scratch, live",
    gradient: "from-indigo-950/60 via-zinc-900 to-zinc-950",
    offset: "mt-8",
  },
  {
    id: "04",
    label: "04_HARDWARE_REVIEW",
    description: "Keyboard & peripherals breakdown",
    gradient: "from-violet-950/40 via-zinc-900 to-zinc-950",
    offset: "mt-32",
  },
];

const journal = [
  {
    date: "2024.05.12",
    readTime: "08 MIN READ",
    title: "Architecting Resilient Systems",
    excerpt:
      "Patterns for building systems that recover gracefully — retries, circuit breakers, and structured error handling in production services.",
  },
  {
    date: "2024.04.28",
    readTime: "05 MIN READ",
    title: "The Aesthetics of Terminal-First Design",
    excerpt:
      "Why developer tools with high-contrast, flat UIs outperform their visually busy counterparts. Precision over decoration.",
  },
];

export default function Broadcast() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <section className="px-6 pt-20 pb-16 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 border-l-2 border-primary/30 pl-6">
            <p className="font-mono text-[11px] tracking-widest text-primary uppercase mb-4 flex items-center gap-2">
              <span className="w-1 h-1 bg-primary inline-block" />
              TRANSMISSION_FEED_01
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-on-surface tracking-tight leading-none mb-4">
              @jyoti_codes
            </h1>
            <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
              Educational software engineering content, hardware reviews, and
              late-night coding sessions. High-density knowledge delivered via
              the visual terminal.
            </p>
          </div>

          <div className="lg:col-span-4 flex items-end">
            <a
              href="https://instagram.com/jyoti_codes"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel rounded-lg text-primary font-mono text-[11px] tracking-widest uppercase px-6 py-3 flex items-center gap-3 hover:bg-primary hover:text-on-primary transition-all duration-300 active:scale-95 group"
            >
              <svg
                className="w-4 h-4 group-hover:rotate-12 transition-transform"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              WATCH ON INSTAGRAM
            </a>
          </div>
        </div>
      </section>

      {/* iPhone Frame Gallery */}
      <section className="flex-grow flex flex-col justify-center mb-24">
        <div className="flex overflow-x-auto no-scrollbar gap-8 px-6 pb-8 snap-x snap-mandatory">
          {reels.map((reel) => (
            <div
              key={reel.id}
              className={`snap-center flex-shrink-0 w-[280px] aspect-[9/19.5] bg-surface-container/50 border border-outline-variant/50 relative iphone-frame ${reel.offset} group`}
            >
              <div
                className={`w-full h-full bg-gradient-to-b ${reel.gradient} overflow-hidden relative`}
              >
                {/* Noise overlay */}
                <div className="absolute inset-0 opacity-20 mix-blend-overlay">
                  <div className="w-full h-full bg-surface-container" />
                </div>

                {/* Preview image for first frame only */}
                {reel.id === "01" && (
                  <Image
                    src="/broadcast-preview.png"
                    alt="Broadcast preview"
                    fill
                    sizes="280px"
                    className="object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                  />
                )}

                {/* Label overlay */}
                <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="font-mono text-[11px] text-primary mb-2">
                    {reel.label}
                  </p>
                  <p className="text-xs text-on-surface-variant/70">
                    {reel.description}
                  </p>
                  <div className="w-6 h-0.5 bg-primary/30 group-hover:w-full transition-all duration-700 mt-2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Journal */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-mono text-[11px] tracking-widest text-primary uppercase flex items-center gap-2">
            <span className="w-1 h-1 bg-primary" />
            ENCRYPTED_JOURNAL_V1
          </h2>
          <a
            href="https://instagram.com/jyoti_codes"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-on-surface-variant/60 hover:text-primary transition-colors"
          >
            VIEW_ALL →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {journal.map((entry) => (
            <div
              key={entry.title}
              className="glass-panel p-6 group cursor-pointer hover:border-primary/40 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-xs text-primary/60">
                  {entry.date}
                </span>
                <span className="font-mono text-xs text-on-surface-variant/40">
                  {entry.readTime}
                </span>
              </div>
              <h3 className="text-lg font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">
                {entry.title}
              </h3>
              <p className="text-sm text-on-surface-variant/70 leading-relaxed mb-4">
                {entry.excerpt}
              </p>
              <div className="flex items-center gap-2 font-mono text-[11px] text-primary tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                READ_LOG
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
