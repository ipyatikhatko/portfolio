import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { Mail, Download, Layers3, Braces, Workflow } from "lucide-react";
import { ContactSection } from "@/components/site-footer";
import { profile, siteUrl } from "@/lib/profile";
export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
};
const work = [
  {
    title: "A business platform, modernized.",
    company: "AIM",
    period: "2025 — Present",
    text: "Replaced legacy data access with typed API contracts. Co-designed flexible authorization and built shared backend infrastructure.",
    tags: ["Next.js", "OpenAPI", "FastAPI", "RBAC"],
    href: "/cv#aim",
    icon: Braces,
  },
  {
    title: "Real-time SaaS, from MVP onward.",
    company: "Confidential SaaS · B2B contract",
    period: "2024 — 2025",
    text: "Led frontend implementation through MVP and redesign. Built a reusable ecosystem for live, virtualized data tables.",
    tags: ["React", "TypeScript", "TanStack", "Socket.IO"],
    href: "/cv#b2b",
    icon: Layers3,
  },
  {
    title: "Frontend ownership, beyond the code.",
    company: "Incode Group",
    period: "2022 — 2024",
    text: "Set technical direction for an enterprise reporting platform, delivered streaming interfaces, and mentored a junior engineer.",
    tags: ["Architecture", "Real-time data", "Mentoring"],
    href: "/cv#incode",
    icon: Workflow,
  },
];
export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" data-enter aria-labelledby="hero-title">
        <div className="wrap hero-wrap">
          <h1 id="hero-title">
            Full-stack engineer.
            <br />
            <span>Product-minded.</span>
          </h1>
          <div className="hero-bottom">
            <div className="hero-intro">
              <p>
                I’m Ilya. I build web applications from frontend architecture to
                production delivery. <strong>6+ years</strong> turning complex
                requirements into software people can use.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                  <Mail size={18} /> Contact Ilya
                </a>
                <Link className="btn btn-outline" href="/cv">
                  Read my CV
                </Link>
              </div>
            </div>
            <dl className="hero-facts">
              <div>
                <dt>Focus</dt>
                <dd>Architecture & product delivery</dd>
              </div>
              <div>
                <dt>Core stack</dt>
                <dd>React · TypeScript · Next.js</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Kyiv, Ukraine</dd>
              </div>
              <div>
                <dt>Working across</dt>
                <dd>Ukraine & international teams</dd>
              </div>
            </dl>
          </div>
          <div className="hero-footnote">
            <span>Frontend depth. Full-stack perspective.</span>
            <a href="#work">
              See selected work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="work-title">Selected engineering work.</h2>
            <p>
              Real systems. Different challenges.
              <br />A consistent sense of ownership.
            </p>
          </div>
          <div className="work-list">
            {work.map(
              ({ title, company, period, text, tags, href, icon: Icon }) => (
                <article className="work-row" key={company}>
                  <div className="work-meta">
                    <span className="work-symbol">
                      <Icon size={26} strokeWidth={1.4} />
                    </span>
                    <h3>{company}</h3>
                    <span>{period}</span>
                  </div>
                  <div className="work-content">
                    <h4>
                      <Link href={href}>{title}</Link>
                    </h4>
                    <p>{text}</p>
                    <ul
                      className="tags"
                      aria-label="Technologies and strengths"
                    >
                      {tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <Link className="work-link" href={href}>
                    Read experience
                    <span className="sr-only"> at {company}</span>
                  </Link>
                </article>
              ),
            )}
          </div>
          <p className="confidential-note">
            Client and product identities are withheld where required by
            confidentiality agreements.
          </p>
        </div>
      </section>
      <section
        className="perspective-section"
        data-moment="word-highlight"
        aria-labelledby="perspective-title"
      >
        <div className="wrap">
          <h2 id="perspective-title">
            Engineering with the whole product in mind.
          </h2>
          <p className="mo-wh__text">
            I connect <strong>frontend architecture</strong>, backend systems
            and delivery. From the first working MVP to a production redesign, I
            take responsibility for how the pieces fit together.
          </p>
          <div className="perspective-bottom">
            <p>
              Architecture ownership. Code review. Mentoring. Knowledge
              transfer.
            </p>
            <Link className="btn btn-outline" href="/cv#strengths">
              Read my approach
            </Link>
          </div>
        </div>
      </section>
      <section className="expertise-section" aria-labelledby="expertise-title">
        <div className="wrap expertise-layout">
          <div>
            <h2 id="expertise-title">
              Depth where it matters.
              <br />
              Range where it helps.
            </h2>
            <p>
              Frontend is my core strength. Backend, APIs and cloud delivery let
              me carry a feature across the full system.
            </p>
            <a className="text-link" href={profile.pdf} download>
              <Download size={18} /> Download CV{" "}
              <span className="file-label">PDF</span>
            </a>
          </div>
          <div className="skill-rows">
            <div>
              <h3>Interfaces & architecture</h3>
              <p>React · Next.js · TypeScript · Tailwind CSS</p>
            </div>
            <div>
              <h3>Data & real-time</h3>
              <p>TanStack · WebSockets · Socket.IO · SSE</p>
            </div>
            <div>
              <h3>Backend & integration</h3>
              <p>Node.js · NestJS · FastAPI · PostgreSQL</p>
            </div>
            <div>
              <h3>Delivery & quality</h3>
              <p>AWS · Docker · GitHub Actions · Vitest</p>
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
  );
}
