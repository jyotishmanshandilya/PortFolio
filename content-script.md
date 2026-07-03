# Portfolio Content Script

Fill in, cut, or rewrite anything. Return this file and I'll apply it to the codebase.

---

## Hero Card (`/`)

**Badge** (monospace label above the name, currently empty):
```
Portfolio
```
> Alternative options: `SE1_@_OUTCOMES`, `BACKEND_ENGINEER`, `JYOTISHMAN.DEV`

**Headline** (large display text, split across two lines):
```
Jyotishman
Shandilya
```
> Keep as-is or shorten the first name to just "Jyoti" for mobile feel.

**Bio paragraph** (below headline, ~2–3 sentences):
```
Software engineer and vibecoder building systems that scale fast and
don't break. Checkout my reels on software engineering topics @jyoti_codes 

```
> Highlights (orange animated underline) go on: `@jyoti_codes`

**Primary CTA button label:**
```
Book a call
```

**Secondary CTA button label:**
```
Projects
```

---

## Social Links Bar (`/`)

Labels next to icons — confirm or change:
- GitHub → `GitHub`
- LinkedIn → `LinkedIn`  
- Instagram → `Instagram`

---

## Work History (`/` — WORK_HISTORY section)

### Software Engineer 1 · Outcomes® · Jun 2025 → Present
```
- Identified embedding retrieval bottlenecks in the Text-Response-Classification system using Kibana metrics, then implemented vector indexes and resolved memory leaks, reducing retrieval latency by ~1000x.
- Took full ownership of migrating a legacy test harness from Java 8 to Java 21 (used by 4 internal teams), accelerated refactoring with Copilot CLI, and collaborated with DevOps to transition the deployment from EC2 to EKS on Jenkins.
- Led the custom operator migration on the Rules Engine, hardening operator contracts and introducing IllegalArgumentException validation, reducing the risk of developers creating malformed JSON rules that violate business constraints.
- Resolved multiple OX security vulnerabilities and provisioned AWS infrastructure (S3, IAM, SQS, SNS) using Terraform, improving the team's security posture and expanding infrastructure-as-code coverage.
- Built Grafana dashboards and alert rules for cron job monitoring and wired Microsoft Teams as the contact point, enabling real-time incident visibility across the team.
```
> Highlights: check for important terms and numbers

---

### Software Engineering Intern · Outcomes® · Jan 2025 → Jun 2025
```
Productionised an AI classification system on Amazon Bedrock that Walgreens
uses to classify inbound messages from 1M+ patients. Improved model accuracy
by 85% via a reinforced LLM training pipeline, cut manual review effort by
80%, and wired output into SQS and SFTP pipelines for automated downstream actions.
```
> Highlights: `Amazon Bedrock`, `1M+ patients`, `85%`, `80%`

---

### Software Engineering Intern · Boeing · May 2024 → Jul 2024
```
Built a GenAI-driven RAG chatbot for lab automation that cut response times
by 50%. Optimised processing with a GPU-accelerated library (30% faster
execution) and automated software installation via batch scripting —
reducing environment setup time by 92%.
```
> Highlights: `GenAI-driven RAG`, `50%`, `30% faster`, `92%`

---

### Frontend Developer · BroadBITS · 2023
```
Built UI interfaces for cybersecurity products — responsive, fast, and designed
to not confuse the people using them.
```

---

### Web Dev Domain Head · Research Society MIT Manipal · 2022 → 2024
```
Led the web development wing, mentored juniors getting into full-stack
development, and shipped internal projects. One of the best decisions I
made in college.
```

---

## Projects Page (`/projects`)

**Page label** (monospace section tag):
```
BUILD_LOG
```

**Page headline** (large display):
```
Things I
built.
```

**Page subheading** (below headline):
```
Side projects, experiments, and tools — mostly backend-heavy,
occasionally a frontend that doesn't look like Bootstrap.
```
> Highlights: `backend-heavy`

---

### Project 1 — JobSwipe

**Index:** `01`  
**Title:** `JobSwipe`  
**Tagline:**
```
India-first job discovery engine built on Greenhouse.
```
**Description:**
```
Aggregates job listings from Greenhouse-hosted boards, filters for
India-based roles, and surfaces them in one place. Runs scheduled
scrapers with Google Custom Search, extracts years-of-experience
from job descriptions via regex + JSoup, and stores everything in
PostgreSQL with JWT-based auth.
```
> Highlights: `Greenhouse-hosted boards`, `India-based roles`, `Google Custom Search`

**Tags:** `Java` · `Spring Boot` · `PostgreSQL` · `Greenhouse API`  
**Type label:** `BACKEND`

---

### Project 2 — Portfolio (this site)

**Index:** `02`  
**Title:** `This site`  
**Tagline:**
```
Dark terminal aesthetic. Fast by default.
```
**Description:**
```
Built with Next.js 16 App Router, React 19, and Tailwind v4. Uses
Supabase for the blog backend, @paper-design/shaders-react for the
dithering hero effect, and framer-motion for everything that moves.
Obsidian-inspired design system with a strict dark palette.
```
> Highlights: `Next.js 16`, `React 19`, `Tailwind v4`, `Obsidian-inspired`

**Tags:** `Next.js` · `Tailwind v4` · `Supabase` · `TypeScript`  
**Type label:** `FULLSTACK`

---

### Project 3 — [keep it as is, DASCII]


## Blog Page (`/blog`)

**Page label** (monospace section tag):
```
WRITING_LOG
```

**Page headline** (large display):
```
Writing.
```

**Page subheading:**
```
Notes on backend engineering, system design, and the craft of
building things that scale. Written for engineers who want the
real explanation, not the tutorial version.
```
> Highlights: `engineering`, `craft`

---

## Footer

**Brand name / log line:**
```
SYSTEM_LOG_v2.0.4
```

**Copyright line:**
```
© 2026 Jyotishman Shandilya
```

**Metrics block** (the terminal-style key:value grid at the bottom):
```
status:   active_link
protocol: secure_v4
encoding: raw_utf8
env:      prod

coord:    28.6139° N
coord:    77.2090° E
host:     vercel
region:   ASIA_PACIFIC

```
> Instead of this put the exact location of this address on google map: Kaggadasapura, Bengaluru East, Karnataka

---

## Ticker (scrolling marquee at the bottom of every page)

Current ticker items — confirm or replace:
```
SOFTWARE ENGINEER  ·  OPEN TO GOOD CONVERSATIONS  ·  @JYOTI_CODES  ·
.  BANGALORE, IN  · OUTCOMES·
BUILDING IN PUBLIC  ·
```

---

## NavBar links

Currently:
- `~/home` → `/`
- `~/projects` → `/projects`
- `~/blog` → `/blog`
