const metrics = [
  [
    { key: "status", value: "active_link", highlight: true },
    { key: "lat", value: "13.0019° N", highlight: false },
  ],
  [
    { key: "protocol", value: "secure_v4", highlight: false },
    { key: "lng", value: "77.6494° E", highlight: false },
  ],
  [
    { key: "env", value: "prod", highlight: false },
    { key: "district", value: "Bengaluru East", highlight: false },
  ],
  [
    { key: "host", value: "vercel", highlight: false },
    { key: "region", value: "ASIA_PACIFIC", highlight: false },
  ],
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/8 bg-black/50 backdrop-blur-2xl relative z-10">
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <div className="mb-10">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-sm font-bold text-primary tracking-widest">
              SYSTEM_LOG_v2.0.4
            </span>
            <span className="font-mono text-[11px] tracking-widest text-on-surface-variant/60 uppercase">
              © 2026 Jyotishman Shandilya
            </span>
          </div>
        </div>

        <div className="border-t border-outline-variant/20 pt-6">
          <p className="font-mono text-[11px] tracking-widest text-primary/80 uppercase mb-4">
            COMMAND_CENTER_METRICS
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {metrics.map((col, i) => (
              <div key={i} className="flex flex-col gap-1">
                {col.map(({ key, value, highlight }) => (
                  <span key={key} className="font-mono text-xs text-on-surface-variant/50">
                    {key}:{" "}
                    <span className={highlight ? "text-primary" : ""}>{value}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
