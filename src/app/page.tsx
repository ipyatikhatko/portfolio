import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import AsciiSculpture from "@/components/ascii-sculpture";
import { ContactSection } from "@/components/site-footer";
import { siteUrl } from "@/lib/profile";
export const metadata: Metadata = {
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
};
const work = [
  {
    title: "From legacy to something better.",
    company: "AIM",
    period: "2025 — Present",
    text: "Replaced legacy data access with typed API contracts. Co-designed flexible authorization and built shared backend infrastructure.",
    tags: ["Next.js", "OpenAPI", "FastAPI", "RBAC"],
    href: "/cv#aim",
    diagram: "[ UI ]\n   |\n[ API ]--[ AUTH ]",
  },
  {
    title: "Making room for real-time.",
    company: "Confidential SaaS · B2B contract",
    period: "2024 — 2025",
    text: "Led frontend implementation through MVP and redesign. Built a reusable ecosystem for live, virtualized data tables.",
    tags: ["React", "TypeScript", "TanStack", "Socket.IO"],
    href: "/cv#b2b",
    diagram: "  DATA\n   |\n[ LIVE ] -> [ UI ]",
  },
  {
    title: "A frontend, built to grow.",
    company: "Incode Group",
    period: "2022 — 2024",
    text: "Set technical direction for an enterprise reporting platform, delivered streaming interfaces, and mentored a junior engineer.",
    tags: ["Architecture", "Real-time data", "Mentoring"],
    href: "/cv#incode",
    diagram: "[ SYSTEM ]\n |   |   |\nUI  DATA  TEAM",
  },
];
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="home-page">
      <section className="hero studio-hero" aria-labelledby="hero-title">
        <div className="wrap studio-stage">
          <div className="studio-intro">
            <h1 id="hero-title">Creative code.<br /><span>Real products.</span></h1>
            <p>I’m Ilya, a developer and product builder in Kyiv. I connect expressive interfaces with the systems that make them work.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="#contact">Start a collaboration <ArrowUpRight size={17} /></Link>
              <Link className="text-link" href="#work">Explore the work <ArrowDown size={15} /></Link>
            </div>
            <div className="studio-byline"><span>Ilya Pyatikhatko</span><span>Independent thinking. Full-stack building.</span></div>
          </div>
          <AsciiSculpture />
          <div className="stage-foot"><span>Interfaces / systems / everything in between</span><Link href="#work">Scroll to explore <ArrowDown size={13} /></Link></div>
        </div>
      </section>
      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="section-heading"><h2 id="work-title">Built with intent<span className="punctuation">.</span></h2><p>Selected engineering work.<br />Real problems, considered solutions.</p></div>
          <div className="work-list">
            {work.map(({ title, company, period, text, tags, href, diagram }) => (
              <article className="work-row" key={company}>
                <Link className="work-object" href={href} aria-label={`Read experience at ${company}`}>
                  <pre className="work-ascii" aria-hidden="true">{diagram}</pre>
                  <ArrowUpRight className="work-arrow" size={21} />
                </Link>
                <div className="work-meta"><h3>{company}</h3><span>{period}</span></div>
                <div className="work-content"><h4><Link href={href}>{title}</Link></h4><p>{text}</p><ul className="tags" aria-label="Technologies and strengths">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>
                <Link className="work-link" href={href}>Read the story <ArrowUpRight size={15} /><span className="sr-only"> at {company}</span></Link>
              </article>
            ))}
          </div>
          <p className="confidential-note">Some names stay confidential. The thinking is mine to share.</p>
        </div>
      </section>
      <section className="perspective-section" id="approach" aria-labelledby="perspective-title">
        <div className="wrap perspective-layout">
          <h2 id="perspective-title">A builder’s curiosity.<br /><span>An engineer’s care.</span></h2>
          <div className="perspective-copy"><p>I like the space between a good idea and a working product. The part where design, architecture and a little experimentation have to find common ground.</p><p>Frontend is my core. Backend, APIs and delivery let me follow an idea all the way through.</p><Link className="text-link" href="/cv#strengths">More about how I work <ArrowUpRight size={16} /></Link></div>
          <div className="practice-rail"><div><span>01 / Feel</span><p>Interfaces that make sense.</p></div><div><span>02 / Structure</span><p>Systems with room to grow.</p></div><div><span>03 / Follow-through</span><p>From the first build to production.</p></div></div>
        </div>
      </section>
      <section className="expertise-section" aria-labelledby="expertise-title">
        <div className="wrap expertise-layout"><div><h2 id="expertise-title">The tools change.<br />The craft stays.</h2><p>6+ years building web applications, real-time interfaces and SaaS products.</p><Link className="text-link" href="/cv">Experience & full toolkit <ArrowUpRight size={16} /></Link></div><div className="skill-rows"><div><h3>Interfaces</h3><p>React · Next.js · TypeScript · Tailwind CSS</p></div><div><h3>Live systems</h3><p>TanStack · WebSockets · Socket.IO · SSE</p></div><div><h3>Under the surface</h3><p>Node.js · FastAPI · PostgreSQL · OpenAPI</p></div><div><h3>Out in the world</h3><p>AWS · Docker · GitHub Actions · Vitest</p></div></div></div>
      </section>
      <ContactSection />
    </main>
  );
}
