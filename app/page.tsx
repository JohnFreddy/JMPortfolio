"use client";

import { useEffect, useRef, useState } from "react";

/* ─── Data ─────────────────────────────────────────────────── */

const NAV_LINKS = ["About", "Skills", "Projects", "Production", "Experience", "Contact"];

const SKILLS = {
  "AI / ML": [
    "Claude API",
    "OpenAI API",
    "Vercel AI SDK",
    "RAG Pipelines",
    "AI Agents",
    "Tool Calling",
    "MCP Protocol",
    "Voyage AI",
    "Embeddings",
    "Vector Search",
    "Prompt Engineering",
    "pgvector",
  ],
  "Full-Stack": [
    "TypeScript",
    "Angular (v20+)",
    "React",
    "Next.js",
    "Svelte",
    "Node.js",
    "Java",
    "Go",
    "Python",
    "C#",
    "MongoDB",
    "PostgreSQL / SQL",
    "Supabase",
    "Microservices",
    "REST APIs",
  ],
  "DevOps / Cloud": [
    "AWS",
    "GCP",
    "Docker",
    "Vercel",
    "GitHub Actions",
    "CI/CD",
    "Git",
    "Scrum / Agile",
    "Linux",
  ],
};

const REAL_PROJECTS = [
  {
    title: "Infosafe CSI — Chemical Management Software",
    url: "https://www.chemicalsafety.com.au/services/software-systems-and-tools/chemical-management-software.aspx",
    tagline: "Enterprise SaaS for workplace chemical safety & compliance (Australia)",
    description:
      "Fully integrated, web-based chemical management platform used by schools, hospitals, and the automotive industry across Australia. Covers the full lifecycle of hazardous chemicals: receiving, storing, transporting, and disposal — all in one system. Leading a modernisation effort migrating the legacy codebase to the latest Angular, .NET, and SQL, while delivering new features and improving UX.",
    highlights: [
      "Complete rewrite of legacy application to Angular v20+, .NET, and SQL",
      "Features: SDS management, chemical inventory, compliance reporting, dangerous goods manifests",
      "Multi-lingual, multi-jurisdictional — covers state and national Australian regulations",
      "ERP integration with SAP; industries served include schools, hospitals, and automotive",
    ],
    tech: ["Angular v20+", "C#", ".NET", "SQL", "TypeScript", "SaaS"],
    role: "Senior Software Developer",
    period: "2022 – Present",
  },
  {
    title: "HiBot — WhatsApp CRM Platform",
    url: "https://hibotchat.com/en/home-en/",
    tagline: "AI-powered omnichannel CRM used in 21 countries",
    description:
      "Multi-agent communication platform that centralises WhatsApp, Instagram, Facebook, Telegram, and Web Chat in a single inbox. Includes AI chatbots, bulk messaging, CRM pipelines, real-time analytics, and e-commerce automation.",
    highlights: [
      "Clients: Mazda, Nissan, Bosch, Teleperformance, Caracol Radio, Universidad de los Andes",
      "Omnichannel: WhatsApp API, Instagram, Facebook, Telegram, Web Chat",
      "AI chatbots, bulk messaging, CRM pipelines, real-time analytics — 21 countries",
    ],
    tech: ["Angular", "Java", "Go", "Python", "MongoDB", "AWS", "Google Cloud", "Microservices", "WhatsApp API"],
    role: "Technical Lead / Senior Developer",
    period: "2018 – 2022",
  },
];

const PROJECTS = [
  {
    title: "AI Knowledge Base",
    tag: "Full-Stack AI App",
    tagColor: "#9d00ff",
    description:
      "Production-grade web application where users upload documents, ask questions, and get streamed AI answers with citations. RAG pipeline with Voyage AI embeddings + Supabase pgvector.",
    tech: ["Next.js", "Claude API", "Vercel AI SDK", "Supabase", "Voyage AI", "pgvector"],
    link: "https://github.com/JohnFreddy/ai-knowledge-base",
    demo: "#",
  }
];

const EXPERIENCE = [
  {
    period: "2022 – Present",
    role: "Senior Software Developer",
    company: "Chemical Safety International · Melbourne, Australia",
    description:
      "Led migration of a legacy application to modern Angular v20+, integrating advanced UI libraries to optimise functionality and enhance UX. Developed new features for a SaaS application using Angular, C#, and SQL, contributing to continuous customer base growth. Working in a fully English-speaking remote environment.",
    current: true,
    type: "work",
  },
  {
    period: "2018 – 2022",
    role: "Technical Lead",
    company: "Sofka Technologies · Medellín, Colombia",
    description:
      "Joined as Junior Developer and grew with the project from 5 to 50+ engineers on a messaging integration platform. Built core features using Angular, Java, Go, MongoDB, and microservices — integrating Facebook and WhatsApp APIs for seamless communication. Led the development team in the final year, driving knowledge sharing, production stability, and client-facing requirements management.",
    current: false,
    type: "work",
  },
  {
    period: "2017 – 2018",
    role: "Software Developer",
    company: "Crearesoft · Medellín, Colombia",
    description:
      "Developed and maintained web applications for clients in the automotive and retail sectors, using Angular, Ruby, Elixir and PostgreSQL. Collaborated with cross-functional teams to deliver high-quality software solutions on time.",
    current: false,
    type: "work",
  },
  {
    period: "2013 – 2015",
    role: "Analysis and Development of Information Systems",
    company: "SENA · Colombia",
    description:
      "Degree in software development covering systems analysis, databases, and application development fundamentals.",
    current: false,
    type: "education",
  },
];

/* ─── StarField ────────────────────────────────────────────── */

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    // ~65 small stars, varied size and opacity
    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.1 + 0.25,
      opacity: Math.random() * 0.55 + 0.15,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.4 + 0.15,
    }));

    let animId: number;
    let t = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.012;

      for (const s of stars) {
        const twinkle = 0.65 + Math.sin(t * s.speed + s.phase) * 0.35;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210, 230, 255, ${s.opacity * twinkle})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ─── Scroll reveal hook ───────────────────────────────────── */

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─── Typewriter ───────────────────────────────────────────── */

function Typewriter({ texts }: { texts: string[] }) {
  const [displayed, setDisplayed] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx));
        setCharIdx((c) => c + 1);
      }, 60);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, 35);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDeleting(false);
      setTextIdx((i) => (i + 1) % texts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts]);

  return (
    <span>
      {displayed}
      <span
        style={{
          display: "inline-block",
          width: "2px",
          height: "1.1em",
          background: "#00ffff",
          marginLeft: "2px",
          verticalAlign: "text-bottom",
          animation: "blink 1s step-end infinite",
          boxShadow: "0 0 8px #00ffff",
        }}
      />
    </span>
  );
}

/* ─── Animated Counter ─────────────────────────────────────── */

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const p = Math.min((now - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ─── Terminal ─────────────────────────────────────────────── */

const TERMINAL_LINES = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "john-fredy-morales" },
  { kind: "cmd", text: "cat stack.txt" },
  { kind: "out", text: "Angular · Node.js · Java · Go · Python · C# · Claude API" },
  { kind: "cmd", text: "git log --oneline -2" },
  { kind: "out", text: "feat: AI knowledge base (RAG + pgvector)" },
  { kind: "out2", text: "feat: Hibot" },
  { kind: "cmd", text: "echo $STATUS" },
  { kind: "out", text: "open-to-work · remote-first ✓" },
];

function Terminal() {
  const [done, setDone] = useState<{ kind: string; text: string }[]>([]);
  const [step, setStep] = useState(0);
  const [char, setChar] = useState(0);

  useEffect(() => {
    if (step >= TERMINAL_LINES.length) return;
    const line = TERMINAL_LINES[step];

    if (line.kind !== "cmd") {
      const t = setTimeout(() => {
        setDone((d) => [...d, line]);
        setStep((s) => s + 1);
        setChar(0);
      }, 90);
      return () => clearTimeout(t);
    }

    if (char < line.text.length) {
      const delay = step === 0 && char === 0 ? 700 : 48 + Math.random() * 32;
      const t = setTimeout(() => setChar((c) => c + 1), delay);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setDone((d) => [...d, line]);
      setStep((s) => s + 1);
      setChar(0);
    }, 180);
    return () => clearTimeout(t);
  }, [step, char]);

  const current = step < TERMINAL_LINES.length ? TERMINAL_LINES[step] : null;
  const finished = step >= TERMINAL_LINES.length;

  const lineColor = (kind: string) => {
    if (kind === "out") return "#4ab8c0";
    if (kind === "out2") return "#2a6a70";
    return "#e2e8f0";
  };

  return (
    <div
      style={{
        background: "rgba(2, 0, 8, 0.95)",
        border: "1px solid rgba(0, 255, 255, 0.18)",
        borderRadius: "12px",
        overflow: "hidden",
        fontFamily: "'Fira Code','JetBrains Mono','Courier New',monospace",
        fontSize: "0.8rem",
        boxShadow:
          "0 0 30px rgba(0,255,255,0.07), 0 28px 64px rgba(0,0,0,0.65), inset 0 1px 0 rgba(0,255,255,0.06)",
        flex: "0 0 360px",
        maxWidth: "360px",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          padding: "0.7rem 1rem",
          background: "rgba(0, 255, 255, 0.03)",
          borderBottom: "1px solid rgba(0, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          gap: "0.45rem",
        }}
      >
        {["#ff5f56", "#ffbd2e", "#27c93f"].map((c) => (
          <span key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c, opacity: 0.85 }} />
        ))}
        <span style={{ marginLeft: "0.6rem", color: "rgba(0,255,255,0.3)", fontSize: "0.7rem", letterSpacing: "0.03em" }}>
          jmorales ~ portfolio
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: "1.1rem 1.25rem 1.4rem", minHeight: "200px" }}>
        {done.map((line, i) => (
          <div key={i} style={{ marginBottom: line.kind === "cmd" ? "0.1rem" : "0.55rem", lineHeight: 1.65 }}>
            {line.kind === "cmd" ? (
              <span>
                <span style={{ color: "#00ffff", textShadow: "0 0 6px rgba(0,255,255,0.6)" }}>❯ </span>
                <span style={{ color: "#e2e8f0" }}>{line.text}</span>
              </span>
            ) : (
              <span style={{ color: lineColor(line.kind), paddingLeft: "0.9rem" }}>
                {line.text}
              </span>
            )}
          </div>
        ))}

        {current?.kind === "cmd" && (
          <div style={{ lineHeight: 1.65 }}>
            <span style={{ color: "#00ffff", textShadow: "0 0 6px rgba(0,255,255,0.6)" }}>❯ </span>
            <span style={{ color: "#e2e8f0" }}>{current.text.slice(0, char)}</span>
            <span
              style={{
                display: "inline-block",
                width: "7px",
                height: "0.9em",
                background: "#00ffff",
                verticalAlign: "text-bottom",
                animation: "blink 1s step-end infinite",
                marginLeft: "1px",
                boxShadow: "0 0 6px rgba(0,255,255,0.8)",
              }}
            />
          </div>
        )}

        {finished && (
          <div style={{ marginTop: "0.1rem", lineHeight: 1.65 }}>
            <span style={{ color: "#00ffff", textShadow: "0 0 6px rgba(0,255,255,0.6)" }}>❯ </span>
            <span
              style={{
                display: "inline-block",
                width: "7px",
                height: "0.9em",
                background: "#00ffff",
                verticalAlign: "text-bottom",
                animation: "blink 1s step-end infinite",
                marginLeft: "1px",
                boxShadow: "0 0 6px rgba(0,255,255,0.8)",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Nav ──────────────────────────────────────────────────── */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled
          ? "rgba(3, 0, 10, 0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(0, 255, 255, 0.08)"
          : "none",
        transition: "all 0.35s ease",
      }}
    >
      <span
        style={{
          fontWeight: 700,
          fontSize: "1.1rem",
          background: "linear-gradient(135deg, #9d00ff, #00ffff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          filter: "drop-shadow(0 0 8px rgba(157,0,255,0.4))",
        }}
      >
        JM
      </span>

      {/* Desktop links */}
      <div
        style={{
          display: "flex",
          gap: "2rem",
          listStyle: "none",
        }}
        className="hidden-mobile"
      >
        {NAV_LINKS.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="nav-link"
            style={{ color: "#a4bbfe", fontSize: "0.875rem", fontWeight: 500, textDecoration: "none" }}
          >
            {l}
          </a>
        ))}
      </div>

      <a
        href="mailto:john.fredy.mor@gmail.com"
        style={{
          background: "linear-gradient(135deg, #9d00ff, #7c3aed)",
          color: "#fff",
          padding: "0.45rem 1.1rem",
          borderRadius: "6px",
          fontSize: "0.8rem",
          fontWeight: 600,
          textDecoration: "none",
          boxShadow: "0 0 14px rgba(157,0,255,0.35)",
        }}
        className="hidden-mobile"
      >
        Hire me
      </a>
    </nav>
  );
}

/* ─── Section wrapper ──────────────────────────────────────── */

function Section({
  id,
  children,
  style,
}: {
  id: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "100px 2rem",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        marginBottom: "1rem",
      }}
    >
      <span
        style={{
          width: "32px",
          height: "2px",
          background: "linear-gradient(90deg, #9d00ff, #00ffff)",
          borderRadius: "2px",
          boxShadow: "0 0 8px rgba(0,255,255,0.5)",
        }}
      />
      <span style={{ color: "#00ffff", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", textShadow: "0 0 8px rgba(0,255,255,0.4)" }}>
        {children}
      </span>
    </div>
  );
}

/* ─── Page ─────────────────────────────────────────────────── */

export default function Portfolio() {
  useReveal();

  return (
    <>
      <StarField />

      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav />

        {/* ── Hero ─────────────────────────────────────────────── */}
        <div
          id="about"
          style={{ position: "relative", overflow: "hidden", minHeight: "100vh" }}
          className="grid-bg"
        >
          {/* Orbs */}
          <div
            className="orb"
            style={{
              position: "absolute",
              top: "-100px",
              right: "-100px",
              width: "600px",
              height: "600px",
              background: "radial-gradient(circle, rgba(157,0,255,0.18) 0%, transparent 70%)",
              animationDelay: "0s",
            }}
          />
          <div
            className="orb"
            style={{
              position: "absolute",
              bottom: "-80px",
              left: "-80px",
              width: "500px",
              height: "500px",
              background: "radial-gradient(circle, rgba(0,255,255,0.12) 0%, transparent 70%)",
              animationDelay: "2s",
            }}
          />

          <div
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              padding: "180px 2rem 100px",
              display: "flex",
              alignItems: "center",
              gap: "4rem",
              flexWrap: "wrap",
            }}
          >
            {/* Text */}
            <div style={{ flex: "1 1 500px" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: "rgba(0, 255, 255, 0.07)",
                  border: "1px solid rgba(0, 255, 255, 0.2)",
                  borderRadius: "100px",
                  padding: "0.3rem 1rem",
                  marginBottom: "1.5rem",
                  boxShadow: "0 0 12px rgba(0,255,255,0.08)",
                }}
              >
                <span style={{ width: "8px", height: "8px", background: "#22c55e", borderRadius: "50%", animation: "pulse-slow 2s infinite", boxShadow: "0 0 6px #22c55e" }} />
                <span style={{ fontSize: "0.78rem", color: "#00ffff", fontWeight: 600 }}>Available for hire</span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 4rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  marginBottom: "0.5rem",
                  color: "#e2e8f0",
                  textShadow: "0 0 40px rgba(157,0,255,0.2)",
                }}
              >
                John Fredy Morales
              </h1>
              <h2
                style={{
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                  fontWeight: 700,
                  marginBottom: "1.5rem",
                  minHeight: "2.5rem",
                }}
              >
                <span className="text-gradient">
                  <Typewriter
                    texts={[
                      "AI Developer",
                      "Full-Stack Engineer",
                    ]}
                  />
                </span>
              </h2>

              <p
                style={{
                  fontSize: "1.05rem",
                  color: "#a4bbfe",
                  lineHeight: 1.8,
                  maxWidth: "560px",
                  marginBottom: "2.5rem",
                }}
              >
                Senior developer from{" "}
                <span style={{ color: "#cc88ff" }}>Medellín, Colombia</span>{" "}
                with 8+ years building scalable, high-performance applications
                across Angular, Node.js, Java, .Net and Go. Now specializing in{" "}
                <span style={{ color: "#00ffff" }}>AI systems</span> — RAG
                pipelines, autonomous agents, and full-stack AI apps powered by{" "}
                <span style={{ color: "#cc88ff" }}>Claude API</span>.
              </p>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <a
                  href="#projects"
                  style={{
                    background: "linear-gradient(135deg, #9d00ff, #00aacc)",
                    color: "#fff",
                    padding: "0.8rem 1.8rem",
                    borderRadius: "8px",
                    fontWeight: 700,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    boxShadow: "0 0 20px rgba(157,0,255,0.4)",
                    transition: "box-shadow 0.2s",
                  }}
                >
                  View Projects
                </a>
                <a
                  href="mailto:john.fredy.mor@gmail.com"
                  style={{
                    background: "rgba(0, 255, 255, 0.04)",
                    border: "1px solid rgba(0, 255, 255, 0.2)",
                    color: "#e2e8f0",
                    padding: "0.8rem 1.8rem",
                    borderRadius: "8px",
                    fontWeight: 600,
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    transition: "all 0.2s",
                  }}
                >
                  Get in touch
                </a>
              </div>

              {/* Stats */}
              <div
                style={{
                  display: "flex",
                  gap: "2.5rem",
                  marginTop: "3rem",
                  paddingTop: "2rem",
                  borderTop: "1px solid rgba(0, 255, 255, 0.08)",
                }}
              >
                {[
                  { to: 8, suffix: "+", label: "Years experience" },
                  { to: 100, suffix: "%", label: "Remote-ready" },
                ].map((s) => (
                  <div key={s.label}>
                    <div
                      style={{
                        fontSize: "1.7rem",
                        fontWeight: 800,
                        background: "linear-gradient(135deg, #9d00ff, #00ffff)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        filter: "drop-shadow(0 0 8px rgba(157,0,255,0.4))",
                      }}
                    >
                      <Counter to={s.to} suffix={s.suffix} />
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "#8a9ab7", marginTop: "2px" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: avatar + terminal */}
            <div style={{ flex: "0 0 360px", display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
              {/* Photo circle */}
              <div
                style={{
                  width: "125px",
                  height: "120px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, rgba(157,0,255,0.15), rgba(0,255,255,0.15))",
                  border: "2px solid rgba(0, 255, 255, 0.45)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flexShrink: 0,
                  boxShadow: "0 0 0 4px rgba(0,255,255,0.06), 0 0 28px rgba(0,255,255,0.18)",
                }}
              >
                <img src="/foto.png" alt="John Fredy Morales" style={{ width: "100%", height: "100%", objectFit: "fill" }} />
              </div>
              <Terminal />
            </div>
          </div>
        </div>

        {/* ── Skills ───────────────────────────────────────────── */}
        <div style={{ background: "rgba(0,255,255,0.015)", borderTop: "1px solid rgba(0,255,255,0.06)", borderBottom: "1px solid rgba(0,255,255,0.06)" }}>
          <Section id="skills">
            <div className="reveal">
              <SectionLabel>Tech Stack</SectionLabel>
              <h2
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                  fontWeight: 800,
                  marginBottom: "0.75rem",
                  color: "#e2e8f0",
                  textShadow: "0 0 30px rgba(157,0,255,0.15)",
                }}
              >
                Skills &amp; Tools
              </h2>
              <p style={{ color: "#8a9ab7", marginBottom: "3rem", maxWidth: "520px" }}>
                Full-stack expertise meets AI specialization. I bridge the gap between engineering and AI.
              </p>
            </div>

            {Object.entries(SKILLS).map(([category, items], gi) => (
              <div key={category} className="reveal" style={{ marginBottom: "2.5rem", transitionDelay: `${gi * 0.1}s` }}>
                <h3
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: "#00ffff",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "1rem",
                    textShadow: "0 0 8px rgba(0,255,255,0.4)",
                  }}
                >
                  {category}
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="skill-tag"
                      style={{
                        padding: "0.35rem 0.9rem",
                        borderRadius: "6px",
                        border: "1px solid rgba(0, 255, 255, 0.1)",
                        background: "rgba(0, 255, 255, 0.03)",
                        fontSize: "0.82rem",
                        color: "#a4bbfe",
                        cursor: "default",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Section>
        </div>

        {/* ── Projects ─────────────────────────────────────────── */}
        <Section id="projects">
          <div className="reveal">
            <SectionLabel>Work</SectionLabel>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                fontWeight: 800,
                marginBottom: "0.75rem",
                color: "#e2e8f0",
                textShadow: "0 0 30px rgba(157,0,255,0.15)",
              }}
            >
              AI Projects
            </h2>
            <p style={{ color: "#8a9ab7", marginBottom: "3rem", maxWidth: "520px" }}>
              Four production-grade AI systems built during an intensive 12-week AI developer curriculum.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
              gap: "1.5rem",
            }}
          >
            {PROJECTS.map((p, i) => (
              <div
                key={p.title}
                className="card-glass reveal"
                style={{
                  borderRadius: "16px",
                  padding: "2rem",
                  transitionDelay: `${i * 0.08}s`,
                }}
              >
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                  <span
                    style={{
                      background: `${p.tagColor}18`,
                      border: `1px solid ${p.tagColor}40`,
                      color: p.tagColor,
                      padding: "0.25rem 0.7rem",
                      borderRadius: "100px",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      boxShadow: `0 0 10px ${p.tagColor}25`,
                    }}
                  >
                    {p.tag}
                  </span>
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub"
                      style={{ color: "#8a9ab7", fontSize: "1.1rem", textDecoration: "none" }}
                    >
                      ↗
                    </a>
                  </div>
                </div>

                <h3 style={{ fontWeight: 700, fontSize: "1.15rem", color: "#e2e8f0", marginBottom: "0.75rem" }}>
                  {p.title}
                </h3>
                <p style={{ color: "#8a9ab7", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                  {p.description}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: "rgba(157,0,255,0.08)",
                        border: "1px solid rgba(157,0,255,0.2)",
                        color: "#cc88ff",
                        padding: "0.2rem 0.65rem",
                        borderRadius: "4px",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── Real-World Products ──────────────────────────────── */}
        <div style={{ background: "rgba(0,255,255,0.015)", borderTop: "1px solid rgba(0,255,255,0.06)", borderBottom: "1px solid rgba(0,255,255,0.06)" }}>
          <Section id="production">
            <div className="reveal">
              <SectionLabel>Production</SectionLabel>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 800, marginBottom: "0.75rem", color: "#e2e8f0", textShadow: "0 0 30px rgba(157,0,255,0.15)" }}>
                Real-World Products
              </h2>
              <p style={{ color: "#8a9ab7", marginBottom: "3rem", maxWidth: "520px" }}>
                Commercial products I helped build and scale in production — serving real customers across multiple countries.
              </p>
            </div>

            {REAL_PROJECTS.map((p, i) => (
              <div
                key={p.title}
                className="card-glass reveal"
                style={{ borderRadius: "16px", padding: "2.5rem", transitionDelay: `${i * 0.08}s`, marginBottom: "1.5rem" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.25rem" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.4rem" }}>
                      <h3 style={{ fontWeight: 800, fontSize: "1.25rem", color: "#e2e8f0" }}>{p.title}</h3>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: "rgba(0, 255, 255, 0.08)",
                          border: "1px solid rgba(0, 255, 255, 0.22)",
                          color: "#00ffff",
                          padding: "0.2rem 0.65rem",
                          borderRadius: "100px",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          textDecoration: "none",
                          textShadow: "0 0 6px rgba(0,255,255,0.4)",
                        }}
                      >
                        Live ↗
                      </a>
                    </div>
                    <p style={{ color: "#9d00ff", fontSize: "0.85rem", fontWeight: 600 }}>{p.tagline}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#8a9ab7", fontSize: "0.78rem", fontWeight: 500 }}>{p.period}</div>
                    <div style={{ color: "#8a9ab7", fontSize: "0.75rem", marginTop: "2px" }}>{p.role}</div>
                  </div>
                </div>

                <p style={{ color: "#a4bbfe", fontSize: "0.9rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>
                  {p.description}
                </p>

                <div style={{ marginBottom: "1.5rem" }}>
                  {p.highlights.map((h) => (
                    <div key={h} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", marginBottom: "0.5rem" }}>
                      <span style={{ color: "#00ffff", marginTop: "2px", flexShrink: 0, textShadow: "0 0 6px rgba(0,255,255,0.5)" }}>▸</span>
                      <span style={{ color: "#8a9ab7", fontSize: "0.85rem", lineHeight: 1.6 }}>{h}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: "rgba(157,0,255,0.08)",
                        border: "1px solid rgba(157,0,255,0.2)",
                        color: "#cc88ff",
                        padding: "0.2rem 0.65rem",
                        borderRadius: "4px",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Section>
        </div>

        {/* ── Experience ───────────────────────────────────────── */}
        <div style={{ background: "rgba(0,255,255,0.015)", borderTop: "1px solid rgba(0,255,255,0.06)", borderBottom: "1px solid rgba(0,255,255,0.06)" }}>
          <Section id="experience">
            <div className="reveal">
              <SectionLabel>Career</SectionLabel>
              <h2
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                  fontWeight: 800,
                  marginBottom: "0.75rem",
                  color: "#e2e8f0",
                  textShadow: "0 0 30px rgba(157,0,255,0.15)",
                }}
              >
                Experience
              </h2>
              <p style={{ color: "#8a9ab7", marginBottom: "3rem", maxWidth: "520px" }}>
                8+ years of shipping production software across the full stack.
              </p>
            </div>

            <div style={{ position: "relative", paddingLeft: "2rem" }}>
              {/* Timeline line */}
              <div
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                  bottom: "0",
                  width: "2px",
                  background: "linear-gradient(180deg, #9d00ff, #00ffff, transparent)",
                  borderRadius: "2px",
                  boxShadow: "0 0 8px rgba(157,0,255,0.3)",
                }}
              />

              {EXPERIENCE.map((e, i) => (
                <div
                  key={e.role}
                  className="reveal"
                  style={{
                    position: "relative",
                    marginBottom: "3rem",
                    transitionDelay: `${i * 0.1}s`,
                  }}
                >
                  {/* Dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "-2.35rem",
                      top: "4px",
                      width: "14px",
                      height: "14px",
                      borderRadius: e.type === "education" ? "3px" : "50%",
                      background: e.current
                        ? "linear-gradient(135deg, #9d00ff, #00ffff)"
                        : e.type === "education"
                        ? "#03000a"
                        : "#0a0518",
                      border: "2px solid " + (e.current ? "#00ffff" : e.type === "education" ? "#9d00ff" : "#2a1a4a"),
                      boxShadow: e.current ? "0 0 10px rgba(0,255,255,0.5)" : "none",
                    }}
                  />

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1.5rem", flexWrap: "wrap" }}>
                    <div style={{ flex: "1 1 300px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.3rem" }}>
                        <h3 style={{ fontWeight: 700, fontSize: "1.05rem", color: "#e2e8f0" }}>
                          {e.role}
                        </h3>
                        {e.current && (
                          <span
                            style={{
                              background: "rgba(0,255,255,0.08)",
                              border: "1px solid rgba(0,255,255,0.25)",
                              color: "#00ffff",
                              padding: "0.15rem 0.6rem",
                              borderRadius: "100px",
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              textShadow: "0 0 6px rgba(0,255,255,0.4)",
                            }}
                          >
                            Current
                          </span>
                        )}
                        {e.type === "education" && (
                          <span
                            style={{
                              background: "rgba(157,0,255,0.1)",
                              border: "1px solid rgba(157,0,255,0.25)",
                              color: "#cc88ff",
                              padding: "0.15rem 0.6rem",
                              borderRadius: "100px",
                              fontSize: "0.7rem",
                              fontWeight: 700,
                            }}
                          >
                            Education
                          </span>
                        )}
                      </div>
                      <div style={{ color: "#00ffff", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.6rem", textShadow: "0 0 6px rgba(0,255,255,0.3)" }}>
                        {e.company}
                      </div>
                      <p style={{ color: "#8a9ab7", fontSize: "0.88rem", lineHeight: 1.7, maxWidth: "620px" }}>
                        {e.description}
                      </p>
                    </div>
                    <div
                      style={{
                        color: "#8a9ab7",
                        fontSize: "0.8rem",
                        fontWeight: 500,
                        whiteSpace: "nowrap",
                        paddingTop: "4px",
                      }}
                    >
                      {e.period}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* ── Contact ──────────────────────────────────────────── */}
        <Section id="contact">
          <div
            className="reveal"
            style={{
              textAlign: "center",
              maxWidth: "640px",
              margin: "0 auto",
            }}
          >
            <SectionLabel>Contact</SectionLabel>
            <h2
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontWeight: 800,
                marginBottom: "1rem",
                color: "#e2e8f0",
                textShadow: "0 0 40px rgba(157,0,255,0.2)",
              }}
            >
              Let&apos;s build something
              <br />
              <span className="text-gradient">remarkable together</span>
            </h2>
            <p style={{ color: "#8a9ab7", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              I&apos;m open to senior roles across the full stack — AI systems, backend,
              frontend, or anything in between. If you&apos;re building something and
              need an experienced engineer who ships, I&apos;d love to talk.
              Remote-first, but flexible.
            </p>

            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "2rem" }}>
              <a
                href="mailto:john.fredy.mor@gmail.com"
                style={{
                  background: "linear-gradient(135deg, #9d00ff, #00aacc)",
                  color: "#fff",
                  padding: "0.9rem 2rem",
                  borderRadius: "8px",
                  fontWeight: 700,
                  textDecoration: "none",
                  fontSize: "0.95rem",
                  boxShadow: "0 0 20px rgba(157,0,255,0.4)",
                }}
              >
                Send me an email
              </a>
              <a
                href="https://linkedin.com/in/johnfmorales"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "rgba(0, 255, 255, 0.04)",
                  border: "1px solid rgba(0, 255, 255, 0.15)",
                  color: "#e2e8f0",
                  padding: "0.9rem 2rem",
                  borderRadius: "8px",
                  fontWeight: 600,
                  textDecoration: "none",
                  fontSize: "0.95rem",
                }}
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/JohnFreddy"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "rgba(0, 255, 255, 0.04)",
                  border: "1px solid rgba(0, 255, 255, 0.15)",
                  color: "#e2e8f0",
                  padding: "0.9rem 2rem",
                  borderRadius: "8px",
                  fontWeight: 600,
                  textDecoration: "none",
                  fontSize: "0.95rem",
                }}
              >
                GitHub
              </a>
            </div>

            <div style={{ color: "#8a9ab7", fontSize: "0.82rem", lineHeight: 2 }}>
              <p>john.fredy.mor@gmail.com · +57 321 721 4019</p>
              <p>Medellín, Colombia · Open to remote worldwide</p>
              <p style={{ marginTop: "0.25rem" }}>
                <span style={{ color: "#8a9ab7" }}>Languages: </span>
                Spanish (Native) · English (Professional)
              </p>
            </div>
          </div>
        </Section>

        {/* ── Footer ───────────────────────────────────────────── */}
        <footer
          style={{
            borderTop: "1px solid rgba(0,255,255,0.07)",
            padding: "2rem",
            textAlign: "center",
            color: "#2a3a4a",
            fontSize: "0.8rem",
          }}
        >
          <span>
            Built with{" "}
            <span style={{ color: "#9d00ff" }}>Next.js + Tailwind</span> ·{" "}
            Designed &amp; developed by{" "}
            <span style={{ color: "#cc88ff" }}>Me 💜</span> ·{" "}
            {new Date().getFullYear()}
          </span>
        </footer>

        {/* Mobile nav override style */}
        <style>{`
          @media (max-width: 640px) {
            .hidden-mobile { display: none !important; }
          }
          @media (min-width: 641px) {
            .hidden-mobile { display: flex !important; }
          }
        `}</style>
      </div>
    </>
  );
}
