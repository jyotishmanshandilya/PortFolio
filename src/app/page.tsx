import Link from "next/link";
import ButtonWithIcon from "@/components/ui/button-with-icon";
import {
  SiSpring,
  SiTypescript,
  SiNextdotjs,
  SiPostgresql,
  SiDocker,
  SiNodedotjs,
  SiTailwindcss,
  SiTerraform,
  SiGithubcopilot,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

const experiences = [
  {
    role: "Software Engineer 1",
    company: "Outcomes®",
    period: "JUN 2025 → PRESENT",
    description:
      "Delivered SMS engagement campaigns for Walgreens reaching 120,000+ patients through rules engine work and end-to-end validation. Built a generic receiver API to unify Twilio and Sinch delivery reports, and shipped a Spring Batch replay service that recovered 100,000+ messages during infrastructure outages.",
  },
  {
    role: "Software Engineering Intern",
    company: "Outcomes®",
    period: "JAN 2025 → JUN 2025",
    description:
      "Productionised an AI classification system on Amazon Bedrock that Walgreens uses to classify inbound messages from 1M+ patients. Improved model accuracy by 85% via a reinforced LLM training pipeline, cut manual review effort by 80%, and wired output into SQS and SFTP pipelines for automated downstream actions.",
  },
  {
    role: "Software Engineering Intern",
    company: "Boeing",
    period: "MAY 2024 → JUL 2024",
    description:
      "Built a GenAI-driven RAG chatbot for lab automation that cut response times by 50%. Optimised processing with a GPU-accelerated library (30% faster execution) and automated software installation via batch scripting — reducing environment setup time by 92%.",
  },
  {
    role: "Frontend Developer",
    company: "BroadBITS",
    period: "2023",
    description:
      "Built interfaces for cybersecurity products — responsive, fast, and designed to not confuse the people using them.",
  },
  {
    role: "Web Dev Domain Head",
    company: "Research Society MIT Manipal",
    period: "2022 → 2024",
    description:
      "Led the web development wing, mentored juniors getting into full-stack development, and shipped internal projects. One of the best decisions I made in college.",
  },
];

const skills = [
  { tag: "01", name: "Java / Spring Boot", Icon: SiSpring },
  { tag: "02", name: "TypeScript", Icon: SiTypescript },
  { tag: "03", name: "React / Next.js", Icon: SiNextdotjs },
  { tag: "04", name: "PostgreSQL", Icon: SiPostgresql },
  { tag: "05", name: "Docker", Icon: SiDocker },
  { tag: "06", name: "Node.js", Icon: SiNodedotjs },
  { tag: "07", name: "Tailwind CSS", Icon: SiTailwindcss },
  { tag: "08", name: "Terraform", Icon: SiTerraform },
  { tag: "09", name: "AWS", Icon: FaAws },
  { tag: "10", name: "GitHub Copilot", Icon: SiGithubcopilot },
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
            Backend engineer at{" "}
            <span className="text-on-surface font-semibold">Outcomes®</span>
            , working on systems that scale. I also teach software engineering
            publicly on{" "}
            <a
              href="https://instagram.com/jyoti_codes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-dim transition-colors"
            >
              @jyoti_codes
            </a>{" "}
            — short-form content that makes the hard stuff actually make sense.
            No gatekeeping, just good explanations.
          </p>

          <div className="flex flex-wrap gap-4">
            <ButtonWithIcon
              label="BOOK_A_CALL"
              href="https://calendly.com/jyotishman-dev544/30min"
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
            />
            <ButtonWithIcon
              label="~/projects"
              href="/projects"
              variant="outline"
            />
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
            LOCATION: <span className="text-on-surface">Bangalore, IN</span>
          </span>
          <div className="w-px h-4 bg-outline-variant hidden md:block" />
          <span className="font-mono text-xs text-on-surface-variant hidden md:block">
            OPEN_TO:{" "}
            <span className="text-primary">GOOD_CONVERSATIONS</span>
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

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-black/30 backdrop-blur-md border border-white/8 rounded-md px-4 py-3 flex items-center gap-3 hover:border-white/25 transition-colors group"
            >
              <skill.Icon className="text-on-surface-variant/50 group-hover:text-primary transition-colors shrink-0" size={15} />
              <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
