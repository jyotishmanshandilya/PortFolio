import { TiltCard } from "@/components/ui/be-ui-tilt-card";
import { Highlight } from "@/components/ui/hero-highlight";
import { HeroDitheringCard } from "@/components/ui/hero-dithering-card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn, faInstagram } from "@fortawesome/free-brands-svg-icons";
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
import type { ReactNode } from "react";

type Experience = {
  role: string;
  company: string;
  period: string;
  description: ReactNode;
};

const experiences: Experience[] = [
  {
    role: "Software Engineer 1",
    company: "Outcomes®",
    period: "JUN 2025 → PRESENT",
    description: (
      <ul className="space-y-2">
        <li>Identified embedding retrieval bottlenecks in the Text-Response-Classification system using <Highlight delay={0.3}>Kibana metrics</Highlight>, implemented vector indexes and resolved memory leaks — reducing retrieval latency by <Highlight delay={0.4}>~1000x</Highlight>.</li>
        <li>Took full ownership of migrating a legacy test harness from <Highlight delay={0.3}>Java 8 to Java 21</Highlight> (used by 4 internal teams), accelerated refactoring with Copilot CLI, and collaborated with DevOps to transition from <Highlight delay={0.4}>EC2 to EKS</Highlight> on Jenkins.</li>
        <li>Led the custom operator migration on the <Highlight delay={0.3}>Rules Engine</Highlight>, hardening operator contracts and introducing <Highlight delay={0.4}>IllegalArgumentException</Highlight> validation — reducing the risk of malformed JSON rules that violate business constraints.</li>
        <li>Resolved multiple OX security vulnerabilities and provisioned AWS infrastructure (<Highlight delay={0.3}>S3, IAM, SQS, SNS</Highlight>) using <Highlight delay={0.4}>Terraform</Highlight>, improving security posture and expanding infrastructure-as-code coverage.</li>
        <li>Built <Highlight delay={0.3}>Grafana</Highlight> dashboards and alert rules for cron job monitoring and wired <Highlight delay={0.4}>Microsoft Teams</Highlight> as the contact point — enabling real-time incident visibility across the team.</li>
      </ul>
    ),
  },
  {
    role: "Software Engineering Intern",
    company: "Outcomes®",
    period: "JAN 2025 → JUN 2025",
    description: (
      <>
        Productionised an AI classification system on{" "}
        <Highlight delay={0.4}>Amazon Bedrock</Highlight> that Walgreens uses
        to classify inbound messages from{" "}
        <Highlight delay={0.5}>1M+ patients</Highlight>. Improved model
        accuracy by <Highlight delay={0.6}>85%</Highlight> via a reinforced LLM
        training pipeline, cut manual review effort by{" "}
        <Highlight delay={0.7}>80%</Highlight>, and wired output into SQS and
        SFTP pipelines for automated downstream actions.
      </>
    ),
  },
  {
    role: "Software Engineering Intern",
    company: "Boeing",
    period: "MAY 2024 → JUL 2024",
    description: (
      <>
        Built a <Highlight delay={0.4}>GenAI-driven RAG</Highlight> chatbot for
        lab automation that cut response times by{" "}
        <Highlight delay={0.5}>50%</Highlight>. Optimised processing with a
        GPU-accelerated library (<Highlight delay={0.6}>30% faster</Highlight>{" "}
        execution) and automated software installation via batch scripting —
        reducing environment setup time by{" "}
        <Highlight delay={0.7}>92%</Highlight>.
      </>
    ),
  },
  {
    role: "Frontend Developer",
    company: "BroadBITS",
    period: "2023",
    description:
      "Built UI interfaces for cybersecurity products — responsive, fast, and designed to not confuse the people using them.",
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
        <HeroDitheringCard />
      </section>

      {/* Social Links Bar */}
      <section className="px-6 pb-16 max-w-7xl mx-auto w-full flex justify-center">
        <div
          className="inline-flex items-center gap-4 md:gap-6 px-5 md:px-8 py-2.5 md:py-3 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(20px) saturate(1.3)",
            WebkitBackdropFilter: "blur(20px) saturate(1.3)",
            border: "1px solid rgba(255,255,255,0.10)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 24px rgba(0,0,0,0.4)",
          }}
        >
          <a href="https://github.com/jyotishman-shandilya" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
            <FontAwesomeIcon icon={faGithub} className="w-3.5 h-3.5" />
            GitHub
          </a>
          <div className="w-px h-4 bg-white/10" />
          <a href="https://www.linkedin.com/in/jyotishman-shandilya/" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
            <FontAwesomeIcon icon={faLinkedinIn} className="w-3.5 h-3.5" />
            LinkedIn
          </a>
          <div className="w-px h-4 bg-white/10" />
          <a href="https://instagram.com/jyoti_codes" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
            <FontAwesomeIcon icon={faInstagram} className="w-3.5 h-3.5" />
            Instagram
          </a>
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
                <div className="text-sm text-on-surface-variant leading-relaxed">
                  {exp.description}
                </div>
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
            <TiltCard
              key={skill.name}
              max={10}
              className="bg-black/30 backdrop-blur-md border border-white/8 rounded-md px-4 py-3 flex items-center gap-3 hover:border-white/25 transition-colors group"
            >
              <skill.Icon className="text-on-surface-variant/50 group-hover:text-primary transition-colors shrink-0" size={15} />
              <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                {skill.name}
              </span>
            </TiltCard>
          ))}
        </div>
      </section>

    </div>
  );
}
