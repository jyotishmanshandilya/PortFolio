const socialLinks = [
  { label: "GitHub", href: "https://github.com/jyotishman-shandilya" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jyotishman-shandilya/" },
  { label: "Instagram", href: "https://instagram.com/jyoti_codes" },
];

const metrics = [
  [
    { key: "status", value: "active_link", highlight: true },
    { key: "coord", value: "28.6139° N", highlight: false },
  ],
  [
    { key: "protocol", value: "secure_v4", highlight: false },
    { key: "coord", value: "77.2090° E", highlight: false },
  ],
  [
    { key: "encoding", value: "raw_utf8", highlight: false },
    { key: "host", value: "JS_NODE_MAIN", highlight: false },
  ],
  [
    { key: "env", value: "stage_live", highlight: false },
    { key: "region", value: "ASIA_PACIFIC", highlight: false },
  ],
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/8 bg-black/50 backdrop-blur-2xl relative z-10">
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-sm font-bold text-primary tracking-widest">
              SYSTEM_LOG_v2.0.4
            </span>
            <span className="font-mono text-[11px] tracking-widest text-on-surface-variant/60 uppercase">
              © 2025 Jyotishman Shandilya
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel rounded-lg font-mono text-sm text-on-surface px-4 py-2 transition-all duration-300 hover:border-primary hover:text-primary"
              >
                {label}
              </a>
            ))}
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
