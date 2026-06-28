import ButtonWithIcon from "@/components/ui/button-with-icon";
import { TiltCard } from "@/components/ui/be-ui-tilt-card";
import { Highlight } from "@/components/ui/hero-highlight";
import type { ReactNode } from "react";

type Project = {
  id: string;
  name: string;
  tagline: ReactNode;
  description: ReactNode;
  tech: string[];
  status: string;
  type: string;
  link: null;
};

const projects: Project[] = [
  {
    id: "01",
    name: "JobSwipe",
    tagline: "India-first job discovery engine built on Greenhouse.",
    description: (
      <>
        Aggregates job listings from{" "}
        <Highlight delay={0.4}>Greenhouse-hosted boards</Highlight>, filters for{" "}
        <Highlight delay={0.5}>India-based roles</Highlight>, and surfaces them
        in one place. Runs scheduled scrapers with{" "}
        <Highlight delay={0.6}>Google Custom Search</Highlight>, extracts
        years-of-experience from job descriptions via regex + JSoup, and stores
        everything in PostgreSQL with JWT-based auth.
      </>
    ),
    tech: ["Java", "Spring Boot", "PostgreSQL", "Greenhouse API", "JWT Auth"],
    status: "ACTIVE",
    type: "BACKEND",
    link: null,
  },
  {
    id: "02",
    name: "This site",
    tagline: "Dark terminal aesthetic. Fast by default.",
    description: (
      <>
        Built with <Highlight delay={0.4}>Next.js 16</Highlight> App Router,{" "}
        <Highlight delay={0.5}>React 19</Highlight>, and{" "}
        <Highlight delay={0.6}>Tailwind v4</Highlight>. Uses Supabase for the
        blog backend, @paper-design/shaders-react for the dithering hero effect,
        and framer-motion for everything that moves.{" "}
        <Highlight delay={0.7}>Obsidian-inspired</Highlight> design system with
        a strict dark palette.
      </>
    ),
    tech: ["Next.js 16", "React 19", "Tailwind v4", "Supabase", "TypeScript"],
    status: "LIVE",
    type: "FULLSTACK",
    link: null,
  },
  {
    id: "03",
    name: "DASCII",
    tagline: "The marketing agency I ran as a college sidequest",
    description: (
      <>
        Built and ran a design and microfrontend agency in college — worked with
        real clients including <Highlight delay={0.4}>Godrej</Highlight> and{" "}
        <Highlight delay={0.5}>House of Shafaq</Highlight>. Handled everything
        from brand identity to production deployments. Shut it down when I
        graduated. No regrets.
      </>
    ),
    tech: ["Next.js", "Microfrontends", "Design Systems", "Branding", "TypeScript"],
    status: "ALUMNI",
    type: "AGENCY",
    link: null,
  },
];

const statusColor: Record<string, string> = {
  LIVE: "text-tertiary border-tertiary/30 bg-tertiary/5",
  ACTIVE: "text-primary border-primary/30 bg-primary/5",
  BUILDING: "text-secondary border-secondary/30 bg-secondary/5",
  ALUMNI: "text-on-surface-variant border-outline-variant/50 bg-surface-container",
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
            Things I built.
          </h1>
          <p className="text-base text-on-surface-variant max-w-lg leading-relaxed">
            Side projects, experiments, and tools — mostly{" "}
            <Highlight delay={0.4}>backend-heavy</Highlight>, occasionally a
            frontend that doesn&apos;t look like Bootstrap.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <TiltCard
              key={project.id}
              className="bg-black/30 backdrop-blur-md border border-white/8 rounded-xl hover:border-white/20 transition-colors duration-300 p-6 md:p-8 group"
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
                    className="font-mono text-[11px] text-on-surface-variant/70 bg-white/5 backdrop-blur-sm border border-white/8 rounded-sm px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <div className="glass-panel p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-widest text-primary uppercase mb-2">
              LET&apos;S_TALK
            </p>
            <p className="text-base text-on-surface-variant">
              Working on something interesting? I&apos;m always up for a good conversation.
            </p>
          </div>
          <ButtonWithIcon
            label="BOOK_A_CALL"
            href="https://calendly.com/jyotishman-dev544/30min"
            target="_blank"
            rel="noopener noreferrer"
            variant="solid"
          />
        </div>
      </section>
    </div>
  );
}
