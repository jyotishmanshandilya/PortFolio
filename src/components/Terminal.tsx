"use client";

import { useState, useEffect, useRef, useCallback, KeyboardEvent } from "react";

type LineType = "input" | "output" | "error" | "system" | "blank";

interface Line {
  type: LineType;
  text: string;
}

const PROMPT = "jyotishman@portfolio:~$";

// ── command definitions ──────────────────────────────────────────────────────

const COMMANDS: Record<string, () => string[]> = {
  help: () => [
    "  ┌─────────────────────────────────────────────────┐",
    "  │           AVAILABLE COMMANDS                    │",
    "  └─────────────────────────────────────────────────┘",
    "",
    "  whoami          →  who is this person",
    "  experience      →  work history & timeline",
    "  skills          →  tech stack breakdown",
    "  projects        →  things I've built",
    "  education       →  academic background",
    "  contact         →  how to reach me",
    "  ls              →  list resume sections",
    "  cat <file>      →  read a section  (try: cat resume.txt)",
    "  clear           →  clear the terminal",
    "",
    "  pro tip: try  sudo hire me",
    "",
  ],

  whoami: () => [
    "",
    "  ██╗ ██╗   ██╗ ██████╗ ████████╗██╗",
    "   ██║ ╚██╗ ██╔╝██╔═══██╗╚══██╔══╝██║",
    "   ██║  ╚████╔╝ ██║   ██║   ██║   ██║",
    "   ██║   ╚██╔╝  ██║   ██║   ██║   ██║",
    "   ██║    ██║   ╚██████╔╝   ██║   ██║",
    "   ╚═╝    ╚═╝    ╚═════╝    ╚═╝   ╚═╝",
    "",
    "  Name       Jyotishman Shandilya",
    "  Role       Software Engineer 1 @ Outcomes®",
    "  Location   Bangalore, India  [12.97° N, 77.59° E]",
    "  Instagram  @jyoti_codes",
    "  Focus      Full-stack systems & intuitive interfaces",
    "",
    "  I build things that scale, ship things that work,",
    "  and document the journey along the way.",
    "",
  ],

  about: () => COMMANDS.whoami(),

  experience: () => [
    "",
    "  ┌─ WORK_HISTORY ─────────────────────────────────────────────┐",
    "",
    "  [JUN 2025 → NOW]  Software Engineer 1 — Outcomes®",
    "  ─────────────────────────────────────────────────────────────",
    "  ▸ SMS campaigns for Walgreens → 120,000+ patients reached",
    "  ▸ Built unified Twilio + Sinch delivery report receiver API",
    "  ▸ Spring Batch replay service — recovered 100K+ msgs",
    "    during production infrastructure outages",
    "",
    "  [JAN–JUN 2025]    Software Engineering Intern — Outcomes®",
    "  ─────────────────────────────────────────────────────────────",
    "  ▸ Shipped AI classifier on Amazon Bedrock for Walgreens",
    "    → classifies inbound messages for 1M+ patients",
    "  ▸ LLM training pipeline → +85% accuracy, -80% manual review",
    "  ▸ Integrated SQS + SFTP pipelines for automated actions",
    "",
    "  [MAY–JUL 2024]    Software Engineering Intern — Boeing",
    "  ─────────────────────────────────────────────────────────────",
    "  ▸ GenAI RAG chatbot for lab automation → -50% response time",
    "  ▸ GPU-accelerated processing → -30% execution time",
    "  ▸ Batch scripting for SW installs → -92% setup time",
    "",
    "  [2023]            Frontend Developer — BroadBITS",
    "  ─────────────────────────────────────────────────────────────",
    "  ▸ Responsive UIs for cybersecurity products",
    "",
    "  [2022–2024]       Web Dev Domain Head — Research Society MIT",
    "  ─────────────────────────────────────────────────────────────",
    "  ▸ Led web dev wing, mentored 20+ students",
    "",
    "  └────────────────────────────────────────────────────────────┘",
    "",
  ],

  skills: () => [
    "",
    "  ┌─ TECH_STACK ────────────────────────────────────────┐",
    "",
    "  BACKEND",
    "  ├─ Java / Spring Boot      ████████████░░  90%",
    "  ├─ Node.js                 ██████████░░░░  75%",
    "  └─ REST API Design         ████████████░░  90%",
    "",
    "  FRONTEND",
    "  ├─ TypeScript              ████████████░░  88%",
    "  ├─ React / Next.js         ███████████░░░  85%",
    "  └─ Tailwind CSS            ████████████░░  90%",
    "",
    "  DATA & INFRA",
    "  ├─ PostgreSQL              ██████████░░░░  78%",
    "  ├─ Docker                  █████████░░░░░  70%",
    "  └─ Big Data (Minor)        ████████░░░░░░  65%",
    "",
    "  └────────────────────────────────────────────────────┘",
    "",
  ],

  projects: () => [
    "",
    "  ┌─ BUILD_LOG ─────────────────────────────────────────┐",
    "",
    "  [ACTIVE]   JobSwipe",
    "             Job discovery for India-based roles.",
    "             Crawls Greenhouse boards via Google CSE,",
    "             extracts YOE from job descriptions.",
    "             Stack: Java · Spring Boot · PostgreSQL · Docker",
    "",
    "  [BUILDING] DASCII",
    "             Digital marketing & dev agency.",
    "             Brand strategy → design → deployment.",
    "             Stack: Next.js · TypeScript · Design Systems",
    "",
    "  [LIVE]     Portfolio Website",
    "             You are here. Obsidian dark design system.",
    "             Stack: Next.js 16 · React 19 · Tailwind v4",
    "",
    "  └────────────────────────────────────────────────────┘",
    "",
  ],

  education: () => [
    "",
    "  ┌─ EDUCATION ─────────────────────────────────────────┐",
    "",
    "  B.Tech — Information Technology",
    "  Minor  — Big Data",
    "  School — Manipal Institute of Technology",
    "  Period — 2021 → 2025",
    "",
    "  Notable: Served as Web Dev Domain Head",
    "  at the Research Society throughout undergrad.",
    "",
    "  └────────────────────────────────────────────────────┘",
    "",
  ],

  contact: () => [
    "",
    "  ┌─ CONTACT ───────────────────────────────────────────┐",
    "",
    "  LinkedIn    linkedin.com/in/jyotishman-shandilya",
    "  Instagram   instagram.com/jyoti_codes",
    "  Email       jyotishman.dev544@gmail.com",
    "",
    "  Best way to reach me: LinkedIn DM or email.",
    "  Response time: < 24h on weekdays.",
    "",
    "  └────────────────────────────────────────────────────┘",
    "",
  ],

  ls: () => [
    "",
    "  drwxr-xr-x  whoami.txt",
    "  drwxr-xr-x  experience.txt",
    "  drwxr-xr-x  skills.txt",
    "  drwxr-xr-x  projects.txt",
    "  drwxr-xr-x  education.txt",
    "  drwxr-xr-x  contact.txt",
    "  drwxr-xr-x  resume.txt",
    "",
    "  hint: cat <filename> to read",
    "",
  ],

  clear: () => [],
};

const CAT_FILES: Record<string, () => string[]> = {
  "resume.txt": () => [
    ...COMMANDS.whoami(),
    ...COMMANDS.experience(),
    ...COMMANDS.skills(),
    ...COMMANDS.projects(),
    ...COMMANDS.education(),
    ...COMMANDS.contact(),
  ],
  "whoami.txt": COMMANDS.whoami,
  "experience.txt": COMMANDS.experience,
  "skills.txt": COMMANDS.skills,
  "projects.txt": COMMANDS.projects,
  "education.txt": COMMANDS.education,
  "contact.txt": COMMANDS.contact,
};

const EASTER_EGGS: Record<string, string[]> = {
  "sudo hire me": [
    "",
    "  [sudo] password for recruiter: ••••••••",
    "  Authenticating...",
    "  ✓ Access granted.",
    "",
    "  Processing request: hire jyotishman...",
    "  ████████████████████████ 100%",
    "",
    "  ✓ Offer letter generated.",
    "  ✓ Onboarding calendar invite sent.",
    "  ✓ Slack workspace joined.",
    "",
    "  Just kidding — but seriously, let's talk.",
    "  linkedin.com/in/jyotishman-shandilya",
    "",
  ],
  "git log": [
    "",
    "  commit a7f3d92 (HEAD -> main)",
    "  Author: Jyotishman Shandilya <jyotishman.dev544@gmail.com>",
    "  Date:   2025",
    "",
    "      feat: shipped portfolio terminal experience",
    "",
    "  commit 3bc1e44",
    "  Date:   2024",
    "",
    "      feat: joined Outcomes® as SWE intern",
    "",
    "  commit d90a117",
    "  Date:   2023",
    "",
    "      feat: interned at Boeing & BroadBITS",
    "",
    "  commit 221f803",
    "  Date:   2021",
    "",
    "      init: started B.Tech @ MIT Manipal",
    "",
  ],
  "rm -rf /": [
    "",
    "  rm: it is dangerous to operate recursively on '/'",
    "  rm: use --no-preserve-root to override this failsafe",
    "",
    "  Nice try. The career stays.",
    "",
  ],
  "rm -rf career": [
    "",
    "  Operation cancelled: career is read-only.",
    "  Hint: careers grow, they don't delete.",
    "",
  ],
  "npm install motivation": [
    "",
    "  npm warn deprecated motivation@0.0.0",
    "  npm warn deprecated   (no longer needed at this stage)",
    "",
    "  added 0 packages in 0ms",
    "",
    "  motivation is built-in. No package needed.",
    "",
  ],
  "curl -X GET life": [
    "",
    "  HTTP/1.1 200 OK",
    "  Content-Type: application/json",
    "",
    '  { "status": "living", "location": "Gurugram, IN",',
    '    "mode": "building", "coffee": true }',
    "",
  ],
  date: [
    `  ${new Date().toDateString()} — another day of shipping code.`,
    "",
  ],
  pwd: [
    "  /home/jyotishman/portfolio",
    "",
  ],
  uname: [
    "  JyotishmanOS 2025.1 x86_64 GNU/Linux",
    "",
  ],
  "uname -a": [
    "  JyotishmanOS 2025.1 (Gurugram) #1 SMP",
    "  x86_64 GNU/Linux",
    "",
  ],
  top: [
    "",
    "  PID   PROCESS              CPU%  MEM",
    "  001   shipping_features    89.2  high",
    "  002   learning_new_tech    72.1  high",
    "  003   @jyoti_codes         45.3  med",
    "  004   dascii_agency        38.7  med",
    "  005   sleep                 2.1  low",
    "",
  ],
  exit: [
    "",
    "  logout",
    "  Connection to portfolio closed.",
    "",
    "  ...just kidding, you can't leave that easily.",
    "",
  ],
};

function processCommand(raw: string): { lines: Line[]; clear: boolean } {
  const trimmed = raw.trim().toLowerCase();
  const output: Line[] = [];
  const addLine = (text: string, type: LineType = "output") =>
    output.push({ type, text });

  if (!trimmed) return { lines: [], clear: false };

  if (trimmed === "clear") return { lines: [], clear: true };

  // Easter eggs & special commands
  if (EASTER_EGGS[trimmed]) {
    EASTER_EGGS[trimmed].forEach((l) => addLine(l));
    return { lines: output, clear: false };
  }

  // cat <file>
  if (trimmed.startsWith("cat ")) {
    const file = trimmed.slice(4).trim();
    if (CAT_FILES[file]) {
      CAT_FILES[file]().forEach((l) => addLine(l));
    } else {
      addLine(`  cat: ${file}: No such file or directory`, "error");
      addLine("  Try: ls", "output");
      addLine("", "output");
    }
    return { lines: output, clear: false };
  }

  // Named commands
  if (COMMANDS[trimmed]) {
    COMMANDS[trimmed]().forEach((l) => addLine(l));
    return { lines: output, clear: false };
  }

  // Unknown
  addLine(
    `  command not found: ${raw.trim()}`,
    "error"
  );
  addLine("  Type 'help' to see available commands.", "output");
  addLine("", "output");
  return { lines: output, clear: false };
}

// ── boot sequence ────────────────────────────────────────────────────────────

const BOOT_LINES: Line[] = [
  { type: "system", text: "  Jyotishman OS v2025.1 — Interactive Resume Terminal" },
  { type: "system", text: "  ─────────────────────────────────────────────────────" },
  { type: "output", text: "" },
  { type: "output", text: "  Booting kernel... ██████████████████████ done." },
  { type: "output", text: "  Mounting resume.txt... ✓" },
  { type: "output", text: "  Loading work history... ✓" },
  { type: "output", text: "  Initialising skills module... ✓" },
  { type: "output", text: "" },
  { type: "system", text: "  Welcome. Type 'help' to see available commands." },
  { type: "output", text: "" },
];

// ── component ────────────────────────────────────────────────────────────────

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(BOOT_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const focusInput = useCallback(() => inputRef.current?.focus(), []);

  const submit = useCallback(() => {
    const cmd = input.trim();
    const echo: Line = { type: "input", text: `${PROMPT} ${input}` };

    if (!cmd) {
      setLines((prev) => [...prev, echo]);
      setInput("");
      return;
    }

    const { lines: result, clear } = processCommand(cmd);

    if (clear) {
      setLines([]);
    } else {
      setLines((prev) => [...prev, echo, ...result]);
    }

    setHistory((prev) => [cmd, ...prev.filter((h) => h !== cmd)]);
    setHistIdx(-1);
    setInput("");
  }, [input]);

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        submit();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHistIdx((prev) => {
          const next = Math.min(prev + 1, history.length - 1);
          setInput(history[next] ?? "");
          return next;
        });
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setHistIdx((prev) => {
          const next = Math.max(prev - 1, -1);
          setInput(next === -1 ? "" : (history[next] ?? ""));
          return next;
        });
      } else if (e.key === "Tab") {
        e.preventDefault();
        const partial = input.toLowerCase().trim();
        const allCmds = [
          ...Object.keys(COMMANDS),
          ...Object.keys(EASTER_EGGS),
          "cat resume.txt",
          "cat whoami.txt",
          "cat experience.txt",
          "cat skills.txt",
          "cat projects.txt",
          "cat education.txt",
          "cat contact.txt",
        ];
        const matches = allCmds.filter((c) => c.startsWith(partial));
        if (matches.length === 1) {
          setInput(matches[0]);
        } else if (matches.length > 1) {
          const tabLine: Line = {
            type: "output",
            text: "  " + matches.join("  "),
          };
          setLines((prev) => [
            ...prev,
            { type: "input", text: `${PROMPT} ${input}` },
            tabLine,
          ]);
        }
      } else if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        setLines([]);
      }
    },
    [input, history, submit]
  );

  const lineColor = (type: LineType) => {
    switch (type) {
      case "input":   return "text-white font-medium";
      case "system":  return "text-[#f08c00] font-bold";
      case "error":   return "text-error";
      default:        return "text-zinc-200";
    }
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full font-mono text-sm cursor-text bg-black/50 backdrop-blur-2xl"
      onClick={focusInput}
    >
      {/* output area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-px">
        {lines.map((line, i) => (
          <div
            key={i}
            className={`whitespace-pre leading-5 select-text ${lineColor(line.type)}`}
          >
            {line.text || " "}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* input row */}
      <div className="border-t border-white/10 px-4 py-3 flex items-center gap-2 bg-black/60 backdrop-blur-xl shrink-0 rounded-b-xl">
        <span className="text-[#f08c00] font-bold whitespace-nowrap text-xs">
          {PROMPT}
        </span>
        <input
          ref={inputRef}
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          className="flex-1 bg-transparent outline-none text-on-surface caret-primary text-sm placeholder-on-surface-variant/30"
          placeholder="type a command..."
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
        />
        <span className="text-primary/60 text-[11px] tracking-widest hidden sm:block">
          TAB to complete · ↑↓ history
        </span>
      </div>
    </div>
  );
}
