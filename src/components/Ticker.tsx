const stats = [
  "COMMITS: 2,400+",
  "FOLLOWERS: 15K+",
  "SYSTEM: NOMINAL",
  "UPTIME: 99.9%",
  "REGION: ASIA_PACIFIC",
  "ACTIVE_THREADS: 64",
];

export default function Ticker() {
  const doubled = [...stats, ...stats];

  return (
    <div className="w-full border-t border-outline-variant/20 bg-surface-container-lowest/80 backdrop-blur-sm py-4 overflow-hidden">
      <div className="animate-ticker items-center gap-12 px-6">
        {doubled.map((stat, i) => (
          <span
            key={i}
            className="font-mono text-xs text-on-surface-variant/70 flex items-center gap-2 whitespace-nowrap"
          >
            <span className="w-1 h-1 bg-primary status-pulse inline-block" />
            [{stat}]
          </span>
        ))}
      </div>
    </div>
  );
}
