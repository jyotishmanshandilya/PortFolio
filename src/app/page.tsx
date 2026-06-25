import Link from "next/link";

const experiences = [
  {
    role: "Software Engineer 1",
    company: "Outcomes®",
    period: "2025 → PRESENT",
    description:
      "Building healthcare software systems. Contributing to patient outcomes through reliable, scalable engineering in a production environment.",
  },
  {
    role: "Software Engineer Intern",
    company: "Outcomes®",
    period: "2024",
    description:
      "Gained hands-on experience in healthcare software development, contributing to production systems and engineering workflows.",
  },
  {
    role: "Software Engineering Intern",
    company: "Boeing",
    period: "2023",
    description:
      "Developed software solutions within the aerospace and defense sector, working within large-scale engineering teams.",
  },
  {
    role: "Frontend Developer",
    company: "BroadBITS",
    period: "2023",
    description:
      "Built responsive frontend interfaces for cybersecurity products, focusing on usability and performance.",
  },
  {
    role: "Web Dev Domain Head",
    company: "Research Society MIT Manipal",
    period: "2022 → 2024",
    description:
      "Led web development initiatives, mentored students in full-stack development, and drove technical projects for the research society.",
  },
];

const skills = [
  { tag: "01", name: "Java / Spring Boot" },
  { tag: "02", name: "TypeScript" },
  { tag: "03", name: "React / Next.js" },
  { tag: "04", name: "PostgreSQL" },
  { tag: "05", name: "Docker" },
  { tag: "06", name: "REST APIs" },
  { tag: "07", name: "Node.js" },
  { tag: "08", name: "Tailwind CSS" },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="px-6 pt-20 pb-20 max-w-7xl mx-auto w-full">
        <div className="border-l-2 border-primary/30 pl-6">
          <p className="font-mono text-[11px] tracking-widest text-primary uppercase mb-4 flex items-center gap-2">
            <span className="w-1 h-1 bg-primary inline-block" />
            TRANSMISSION_INIT_00
          </p>

          <h1 className="text-5xl md:text-7xl font-bold font-sans text-on-surface mb-4 tracking-tight leading-none">
            Jyotishman
            <br />
            <span className="text-primary">Shandilya</span>
          </h1>

          <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed mb-8">
            Software engineer building scalable systems and intuitive
            interfaces. Currently at{" "}
            <span className="text-on-surface font-semibold">Outcomes®</span>{" "}
            delivering healthcare software. Sharing the journey at{" "}
            <a
              href="https://instagram.com/jyoti_codes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-dim transition-colors"
            >
              @jyoti_codes
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="bg-primary text-on-primary font-mono text-[11px] tracking-widest uppercase px-6 py-3 rounded-md hover:bg-primary-dim transition-colors"
            >
              ~/projects
            </Link>
            <Link
              href="/terminal"
              className="glass-panel rounded-md text-primary font-mono text-[11px] tracking-widest uppercase px-6 py-3 hover:bg-primary hover:text-on-primary transition-all duration-300"
            >
              ~/terminal
            </Link>
          </div>
        </div>
      </section>

      {/* Status Bar */}
      <section className="px-6 pb-16 max-w-7xl mx-auto w-full">
        <div className="glass-panel px-6 py-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-tertiary status-pulse" />
            <span className="font-mono text-xs text-on-surface-variant">
              STATUS:{" "}
              <span className="text-tertiary font-bold">EMPLOYED</span>
            </span>
          </div>
          <div className="w-px h-4 bg-outline-variant hidden sm:block" />
          <span className="font-mono text-xs text-on-surface-variant">
            ROLE:{" "}
            <span className="text-on-surface">
              Software Engineer 1 @ Outcomes®
            </span>
          </span>
          <div className="w-px h-4 bg-outline-variant hidden md:block" />
          <span className="font-mono text-xs text-on-surface-variant hidden md:block">
            LOCATION: <span className="text-on-surface">Gurugram, IN</span>
          </span>
          <div className="w-px h-4 bg-outline-variant hidden md:block" />
          <span className="font-mono text-xs text-on-surface-variant hidden md:block">
            OPEN_TO:{" "}
            <span className="text-primary">INTERESTING_PROBLEMS</span>
          </span>
        </div>
      </section>

      {/* Experience */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <h2 className="font-mono text-[11px] tracking-widest text-primary uppercase mb-8 flex items-center gap-2">
          <span className="w-1 h-1 bg-primary" />
          WORK_HISTORY
        </h2>

        <div className="flex flex-col">
          {experiences.map((exp, i) => (
            <div key={i} className="flex gap-5 group">
              <div className="flex flex-col items-center pt-1.5">
                <div className="w-2 h-2 rounded-sm border border-outline-variant group-hover:border-primary group-hover:bg-primary transition-all shrink-0" />
                {i < experiences.length - 1 && (
                  <div className="w-px flex-1 bg-outline-variant/40 my-1 min-h-[2rem]" />
                )}
              </div>
              <div className="pb-8">
                <div className="flex flex-wrap items-baseline gap-3 mb-1">
                  <span className="text-base font-bold text-on-surface">
                    {exp.role}
                  </span>
                  <span className="font-mono text-xs text-primary">
                    {exp.company}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-on-surface-variant/60 uppercase tracking-widest mb-2">
                  {exp.period}
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <h2 className="font-mono text-[11px] tracking-widest text-primary uppercase mb-8 flex items-center gap-2">
          <span className="w-1 h-1 bg-primary" />
          TECH_STACK
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-surface-container border border-outline-variant rounded-md px-4 py-3 flex items-center gap-3 hover:border-primary/50 transition-colors group"
            >
              <span className="font-mono text-xs text-primary/60 group-hover:text-primary transition-colors">
                {skill.tag}
              </span>
              <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="px-6 pb-24 max-w-7xl mx-auto w-full">
        <h2 className="font-mono text-[11px] tracking-widest text-primary uppercase mb-8 flex items-center gap-2">
          <span className="w-1 h-1 bg-primary" />
          EDUCATION
        </h2>

        <div className="glass-panel p-6 flex flex-col md:flex-row justify-between items-start gap-4">
          <div>
            <div className="text-base font-bold text-on-surface mb-1">
              B.Tech — Information Technology
            </div>
            <div className="text-sm text-on-surface-variant">
              Minor in Big Data &middot; Manipal Institute of Technology
            </div>
          </div>
          <div className="font-mono text-xs text-primary whitespace-nowrap shrink-0">
            2021 → 2025
          </div>
        </div>
      </section>
    </div>
  );
}
