import CopyEmail from "./components/CopyEmail";
import SpaceBackground from "./components/SpaceBackground";

const EMAIL = "john.fredy.mor@gmail.com";
const LINKEDIN = "https://linkedin.com/in/johnfmorales";
const GITHUB = "https://github.com/JohnFreddy";
const CV = "/John-Fredy-Morales-CV.pdf";

/* ─── Content (source of truth: CV, Dec 2026) ──────────────── */

const PROFILE_ROWS: [string, React.ReactNode][] = [
  ["Role", "Senior Full-Stack Engineer"],
  ["Now", "Chemical Safety International"],
  ["Experience", "9+ years"],
  ["Leadership", "Led a team of 15 developers"],
  ["Core stack", "Angular · C# / .NET · Java · Go · Node.js"],
  ["Based in", "Medellín, Colombia · UTC−5"],
  ["Languages", "Spanish (native) · English (fluent)"],
];

const ACTIVITY = [
  ["2026", "Went remote with the Melbourne team, from Medellín"],
  ["2022", "Joined Chemical Safety International"],
  ["2020", "Took the lead of the HiBot team of 15 developers"],
  ["2018", "Joined Sofka Technologies to build HiBot"],
];

const CLIENTS = ["Mazda", "Nissan", "Bosch", "Teleperformance"];

const EXPERIENCE = [
  {
    period: "2022 — Now",
    role: "Senior Software Developer",
    company: "Chemical Safety International",
    place: "Melbourne, Australia · remote from Medellín since 2026",
    points: [
      "Led the migration of a legacy application to Angular v20+ inside the company's chemical safety management SaaS.",
      "Builds features in Angular, C# and SQL across Safety Data Sheets, chemical inventory and dangerous-goods reporting.",
      "Worked on-site in Melbourne from 2022 to 2025 and remotely from Medellín since 2026, with English-speaking teams every day.",
    ],
  },
  {
    period: "2018 — 2022",
    role: "Technical Lead",
    company: "Sofka Technologies",
    place: "Medellín, Colombia",
    points: [
      "Helped scale HiBot from 5 to more than 50 developers on a microservices architecture in Angular, Java, Go and MongoDB.",
      "Led a team of 15 developers from 2020 and improved delivery velocity by 32% through mentoring and code review.",
      "Owned client requirements and production stability at 99.9% uptime.",
    ],
  },
  {
    period: "2017 — 2018",
    role: "Junior Developer",
    company: "Crearesoft",
    place: "Medellín, Colombia",
    points: [
      "Built features in Ruby on Rails, Elixir and JavaScript for three products in healthcare and customer service.",
      "Learned concurrent programming with Elixir/OTP and took on mid-level work within a month.",
    ],
  },
];

type Tech = [name: string, icon: string];

const STACK: { group: string; items: Tech[] }[] = [
  {
    group: "Frontend",
    items: [["Angular", "angular"], ["TypeScript", "typescript"], ["React", "react"], ["Next.js", "nextjs"], ["Svelte", "svelte"], ["HTML", "html"], ["CSS", "css"]],
  },
  {
    group: "Backend",
    items: [["Java", "java"], ["Go", "go"], ["C#", "csharp"], [".NET", "dotnet"], ["Node.js", "nodejs"], ["Python", "python"], ["Rails", "rails"], ["Elixir", "elixir"]],
  },
  {
    group: "Data",
    items: [["SQL Server", "sqlserver"], ["PostgreSQL", "postgresql"], ["MongoDB", "mongodb"], ["Redis", "redis"], ["Supabase", "supabase"]],
  },
  {
    group: "Cloud & delivery",
    items: [["AWS", "aws"], ["GCP", "gcp"], ["Vercel", "vercel"], ["Docker", "docker"], ["GitHub Actions", "githubactions"], ["Git", "git"], ["Linux", "linux"]],
  },
  {
    group: "Game & 3D",
    items: [["Unity", "unity"]],
  },
];

const PRACTICES = [
  { group: "Architecture", items: ["Microservices", "REST API design", "System design", "Legacy migration", "SQL"] },
  { group: "AI", items: ["Claude API", "OpenAI API", "RAG pipelines", "Tool calling", "MCP", "pgvector", "Vercel AI SDK"] },
];

/* ─── Icons (one family: 16px grid, 1.5 stroke) ────────────── */

function Arrow() {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
function External() {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3.75H3.75v8.5h8.5V10M9 3h4v4M13 3L7.5 8.5" />
    </svg>
  );
}
function Download() {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2.75v7.5M4.75 7L8 10.25 11.25 7M3 13.25h10" />
    </svg>
  );
}

/* ─── Hero panel: profile as an issue view ─────────────────── */

function ProfilePanel() {
  return (
    <div className="panel enter enter-4" aria-label="Profile summary">
      <div className="panel-bar">
        <div className="crumbs">
          <span>People</span>
          <svg className="icon icon-xs" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 4l4 4-4 4" />
          </svg>
          <span className="crumb-now">John Fredy Morales</span>
        </div>
        <span className="status">
          <span className="dot" aria-hidden="true" />
          Open to work
        </span>
      </div>

      <div className="panel-body">
        <div className="panel-main">
          <h2 className="panel-title">Senior engineer for legacy-to-modern rebuilds and growing teams</h2>
          <p className="panel-text">
            Ships features end to end in Angular and C#, Java and Go. Has led migrations in a
            regulated chemical-compliance SaaS and run delivery on an omnichannel CRM used in 21
            countries.
          </p>

          <div className="activity">
            <div className="activity-head">Activity</div>
            <ol>
              {ACTIVITY.map(([year, text]) => (
                <li key={text}>
                  <span className="activity-dot" aria-hidden="true" />
                  <span className="activity-text">{text}</span>
                  <span className="num activity-year">{year}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <dl className="panel-props">
          {PROFILE_ROWS.map(([k, v]) => (
            <div key={k} className="prop">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ─── Work visuals ─────────────────────────────────────────── */

function InfosafeVisual() {
  const modules = ["Safety Data Sheets", "Chemical inventory", "Dangerous goods", "Compliance reports"];
  return (
    <figure className="visual" aria-label="Infosafe CSI architecture after the rebuild">
      <div className="layer">
        <div className="layer-name">Product</div>
        <div className="chips">
          {modules.map((m) => (
            <span key={m} className="chip">{m}</span>
          ))}
        </div>
      </div>
      <div className="layer layer-accent">
        <div className="layer-name">Interface</div>
        <div className="migrate">
          <span className="old">Legacy UI</span>
          <svg className="migrate-arrow" viewBox="0 0 48 12" aria-hidden="true">
            <path d="M0 6h44M39 1.5L44 6l-5 4.5" />
          </svg>
          <span className="new">Angular v20+</span>
        </div>
      </div>
      <div className="layer">
        <div className="layer-name">Services</div>
        <div className="chips">
          <span className="chip">C# / .NET</span>
          <span className="chip">REST APIs</span>
        </div>
      </div>
      <div className="layer">
        <div className="layer-name">Data</div>
        <div className="chips">
          <span className="chip">SQL</span>
        </div>
      </div>
    </figure>
  );
}

function HibotVisual() {
  const channels = ["WhatsApp", "Meta", "iMessage"];
  const ys = [44, 120, 196];
  return (
    <figure className="visual visual-flow" aria-label="HiBot channel integration">
      <svg viewBox="0 0 520 240" className="flow" role="img" aria-label="WhatsApp, Meta and iMessage feed Java and Go microservices that store to MongoDB and serve one CRM inbox">
        {ys.map((y, i) => (
          <g key={y}>
            <path id={`ch${i}`} className="flow-line" d={`M128 ${y} C 190 ${y}, 190 120, 236 120`} />
            <circle className="pulse" r="2.5">
              <animateMotion dur={`${2.6 + i * 0.4}s`} repeatCount="indefinite" begin={`${i * 0.7}s`}>
                <mpath href={`#ch${i}`} />
              </animateMotion>
            </circle>
            <rect className="node" x="16" y={y - 18} width="112" height="36" rx="8" />
            <text className="node-text" x="72" y={y + 4} textAnchor="middle">{channels[i]}</text>
          </g>
        ))}
        <rect className="node node-strong" x="236" y="84" width="140" height="72" rx="10" />
        <text className="node-text strong" x="306" y="114" textAnchor="middle">Microservices</text>
        <text className="node-sub" x="306" y="134" textAnchor="middle">Java · Go</text>
        <path className="flow-line" d="M376 120 H 400" />
        <rect className="node" x="400" y="62" width="104" height="36" rx="8" />
        <text className="node-text" x="452" y="84" textAnchor="middle">CRM inbox</text>
        <rect className="node" x="400" y="142" width="104" height="36" rx="8" />
        <text className="node-text" x="452" y="164" textAnchor="middle">MongoDB</text>
        <path className="flow-line" d="M400 120 C 392 120, 392 80, 400 80 M400 120 C 392 120, 392 160, 400 160" />
      </svg>
      <dl className="facts">
        <div><dt>Team</dt><dd className="num">5 → 50+</dd></div>
        <div><dt>Reach</dt><dd className="num">21 countries</dd></div>
        <div><dt>Uptime</dt><dd className="num">99.9%</dd></div>
        <div><dt>Velocity</dt><dd className="num">+32%</dd></div>
      </dl>
    </figure>
  );
}

/* ─── Page ─────────────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      <SpaceBackground />
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand" aria-label="John Fredy Morales, home">
            <span className="mark" aria-hidden="true">JM</span>
            <span className="brand-name">John Fredy Morales</span>
          </a>
          <nav aria-label="Sections" className="nav-links">
            <a href="#work">Work</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn btn-small" href={`mailto:${EMAIL}`}>Email me</a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap">
            <p className="avail enter enter-1">
              <span className="dot" aria-hidden="true" />
              <span>
                Available for senior remote roles<span className="avail-loc"> · Medellín, UTC−5</span>
              </span>
            </p>
            <h1 className="display enter enter-2">
              I rebuild legacy software
              <br className="br-wide" /> and scale the teams behind it.
            </h1>
            <p className="lede enter enter-3">
              John Fredy Morales, Senior Full-Stack Engineer with 9+ years in Angular, Java, Go,
              C# and Node.js. I modernise SaaS products, lead teams and keep production steady,
              working in English with teams around the world.
            </p>
            <div className="actions enter enter-3">
              <a className="btn" href={`mailto:${EMAIL}`}>
                Email me <Arrow />
              </a>
              <a className="btn btn-ghost" href={CV} download>
                <Download /> Download CV
              </a>
            </div>

            <ProfilePanel />

            <div className="clients">
              <p>Delivered for enterprise clients including</p>
              <ul>
                {CLIENTS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="section">
          <div className="wrap">
            <h2 className="h2">Selected work</h2>
            <p className="sub">Two products in production, in regulated compliance and real-time messaging.</p>

            <article className="work">
              <div className="work-copy">
                <div className="work-meta num">2022 — Now · Senior Software Developer</div>
                <h3 className="h3">Infosafe CSI</h3>
                <p className="work-lede">
                  Chemical management SaaS used by schools, hospitals and the automotive industry
                  in Australia to manage hazardous chemicals from receiving to disposal.
                </p>
                <ul className="ticks">
                  <li>Led the migration of the legacy application to Angular v20+.</li>
                  <li>Builds features across Safety Data Sheets, inventory and dangerous-goods reporting.</li>
                  <li>Works on the regulatory compliance workflows behind every screen.</li>
                </ul>
                <a
                  className="link"
                  href="https://www.chemicalsafety.com.au/services/software-systems-and-tools/chemical-management-software.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  See the product <External />
                </a>
              </div>
              <InfosafeVisual />
            </article>

            <article className="work work-flip">
              <div className="work-copy">
                <div className="work-meta num">2018 — 2022 · Technical Lead</div>
                <h3 className="h3">HiBot</h3>
                <p className="work-lede">
                  Omnichannel CRM that brings customer conversations into one inbox, built at
                  Sofka Technologies for enterprise clients in 21 countries.
                </p>
                <ul className="ticks">
                  <li>Integrated WhatsApp, Meta and iMessage channels into the CRM.</li>
                  <li>Designed microservices in Java and Go on MongoDB to run at scale.</li>
                  <li>Led 15 developers from 2020 through mentoring and code review.</li>
                </ul>
                <a className="link" href="https://hibotchat.com/en/home-en/" target="_blank" rel="noopener noreferrer">
                  See the product <External />
                </a>
              </div>
              <HibotVisual />
            </article>

            <article className="side">
              <div>
                <div className="work-meta">Side project</div>
                <h3 className="h4">AI Knowledge Base</h3>
                <p>
                  Upload documents, ask questions and get streamed answers with citations. A RAG
                  pipeline with Voyage AI embeddings and Supabase pgvector, built on Next.js and the
                  Claude API.
                </p>
              </div>
              <a className="link" href={`${GITHUB}/ai-knowledge-base`} target="_blank" rel="noopener noreferrer">
                View on GitHub <External />
              </a>
            </article>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <div className="wrap">
            <h2 className="h2">Experience</h2>
            <p className="sub">Nine years, three companies, from junior developer to technical lead.</p>
            <ol className="roles">
              {EXPERIENCE.map((e) => (
                <li key={e.company} className="role">
                  <div className="role-when num">{e.period}</div>
                  <div className="role-body">
                    <h3 className="role-title">
                      {e.role} <span className="at">at</span> {e.company}
                    </h3>
                    <div className="role-place">{e.place}</div>
                    <ul>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              <li className="role">
                <div className="role-when num">2013 — 2015</div>
                <div className="role-body">
                  <h3 className="role-title">
                    Information Systems Analysis and Development <span className="at">at</span> SENA
                  </h3>
                  <div className="role-place">Colombia · Education</div>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="section">
          <div className="wrap">
            <h2 className="h2">Stack</h2>
            <p className="sub">What I use in production, plus the AI tooling I build with on my own projects.</p>
            <div className="stack">
              {STACK.map((s) => (
                <div key={s.group} className="stack-row">
                  <h3>{s.group}</h3>
                  <ul className="tech-grid">
                    {s.items.map(([name, icon]) => (
                      <li key={name} className="tech">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/icons/${icon}.svg`} alt="" width={44} height={44} loading="lazy" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {PRACTICES.map((p) => (
                <div key={p.group} className="stack-row">
                  <h3>{p.group}</h3>
                  <ul className="practice">
                    {p.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="credit">Technology icons from skillicons.dev and Devicon (MIT).</p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact">
          <div className="wrap">
            <h2 className="display display-sm">Hiring a senior engineer who ships?</h2>
            <p className="lede">
              I&apos;m open to senior full-stack and technical lead roles, remote and worldwide. Send me
              the role and I&apos;ll get back to you.
            </p>
            <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <div className="actions">
              <CopyEmail email={EMAIL} />
              <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                LinkedIn <External />
              </a>
              <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub <External />
              </a>
              <a className="btn btn-ghost" href={CV} download>
                <Download /> CV (PDF)
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} John Fredy Morales</span>
          <span>Medellín, Colombia · Spanish & English</span>
        </div>
      </footer>
    </>
  );
}
