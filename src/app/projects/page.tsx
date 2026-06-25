const projects = [
  {
    id: "01",
    name: "JobSwipe",
    tagline: "Job discovery platform targeting India-based roles",
    description:
      "Automated aggregation system that discovers Greenhouse-hosted company boards via Google Custom Search, validates India-specific listings, and extracts years-of-experience from job descriptions using HTML parsing and regex.",
    tech: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "Google CSE API",
      "Greenhouse API",
      "JWT Auth",
    ],
    status: "ACTIVE",
    type: "BACKEND_SYSTEM",
    link: null,
  },
  {
    id: "02",
    name: "DASCII",
    tagline: "Digital marketing and development agency",
    description:
      "Full-service brand enhancement agency providing marketing, development, and design to businesses. Building end-to-end digital presences — from strategy to deployment.",
    tech: ["Next.js", "TypeScript", "Design Systems", "SEO", "Branding"],
    status: "BUILDING",
    type: "AGENCY",
    link: null,
  },
  {
    id: "03",
    name: "Portfolio Website",
    tagline: "This site — Obsidian high-contrast dark design system",
    description:
      "Personal portfolio built with Next.js 16, React 19, and Tailwind v4. Implements the Obsidian design system: near-black surfaces, violet accents, and terminal-inspired aesthetics.",
    tech: ["Next.js 16", "React 19", "Tailwind v4", "TypeScript"],
    status: "LIVE",
    type: "WEB",
    link: null,
  },
];

const statusColor: Record<string, string> = {
  LIVE: "text-tertiary border-tertiary/30 bg-tertiary/5",
  ACTIVE: "text-primary border-primary/30 bg-primary/5",
  BUILDING: "text-secondary border-secondary/30 bg-secondary/5",
};

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <section className="px-6 pt-20 pb-16 max-w-7xl mx-auto w-full">
        <div className="border-l-2 border-primary/30 pl-6">
          <p className="font-mono text-[11px] tracking-widest text-primary uppercase mb-4 flex items-center gap-2">
            <span className="w-1 h-1 bg-primary inline-block" />
            BUILD_LOG
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-on-surface tracking-tight leading-none mb-4">
            ~/projects
          </h1>
          <p className="text-base text-on-surface-variant max-w-lg leading-relaxed">
            Systems I&apos;ve designed, engineered, and shipped. Each one a
            different problem space — healthcare data, job discovery, agency
            infrastructure.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="bg-surface-container border border-outline-variant rounded-xl hover:border-primary/40 transition-colors duration-300 p-6 md:p-8 group"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[11px] text-on-surface-variant/40 mt-1 shrink-0">
                    {project.id}
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors mb-1">
                      {project.name}
                    </h2>
                    <p className="text-sm text-on-surface-variant">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`font-mono text-[11px] tracking-widest uppercase border rounded-sm px-3 py-1 ${statusColor[project.status]}`}
                  >
                    {project.status}
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant/40 uppercase">
                    {project.type}
                  </span>
                </div>
              </div>

              <p className="text-sm text-on-surface-variant leading-relaxed mb-6 ml-8 md:ml-9">
                {project.description}
              </p>

              <div className="ml-8 md:ml-9 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] text-on-surface-variant/70 bg-surface-container-high border border-outline-variant rounded-sm px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <div className="glass-panel p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-primary uppercase mb-2">
              COLLABORATION_PROTOCOL
            </p>
            <p className="text-base text-on-surface-variant">
              Have an interesting problem to solve? Let&apos;s talk.
            </p>
          </div>
          <a
            href="https://www.linkedin.com/in/jyotishman-shandilya/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-on-primary font-mono text-[11px] tracking-widest uppercase px-6 py-3 rounded-md hover:bg-primary-dim transition-colors shrink-0"
          >
            CONNECT_VIA_LINKEDIN
          </a>
        </div>
      </section>
    </div>
  );
}
