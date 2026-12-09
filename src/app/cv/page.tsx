import type { Metadata } from "next";
import { Download, Mail, MapPin, Github, Send } from "lucide-react";
import { profile, experience, expertise, siteUrl } from "@/lib/profile";
import CVNavigation from "@/components/cv-navigation";
import HighlightedText from "@/components/highlighted-text";
import { ContactSection } from "@/components/site-footer";
import Link from "@/components/transition-link";
export const metadata: Metadata = {
  title: "CV — Experience, Skills & Technical Leadership",
  description:
    "Read Ilya Pyatikhatko’s visual CV: 6+ years in frontend architecture, React, TypeScript, real-time SaaS and full-stack delivery. Experience timeline and PDF download.",
  ...(siteUrl ? { alternates: { canonical: "/cv" } } : {}),
  openGraph: {
    title: "Ilya Pyatikhatko — Curriculum Vitae",
    description:
      "6+ years of full-stack engineering, frontend architecture and technical leadership.",
    images: ["/opengraph-image"],
  },
};
export default function CVPage() {
  return (
    <main id="main" tabIndex={-1} className="cv-page">
      <section className="hero cv-hero" data-enter aria-labelledby="cv-title">
        <div className="wrap">
          <div className="cv-title-row">
            <div>
              <h1 id="cv-title">
                Ilya Pyatikhatko<span>Full-stack software engineer.</span>
              </h1>
              <p className="cv-specialism">
                Frontend architecture & product delivery
              </p>
            </div>
            <div className="cv-hero-actions">
              <a className="btn btn-primary" href={profile.pdf} download>
                <Download size={18} /> Download CV{" "}
                <span className="file-label">PDF</span>
              </a>
              <a className="btn btn-outline" href={`mailto:${profile.email}`}>
                <Mail size={18} /> Contact Ilya
              </a>
            </div>
          </div>
          <div className="cv-summary">
            <p>
              6+ years delivering web applications, real-time data interfaces
              and SaaS products. I own frontend technical direction, guide
              architectural modernization and help teams take products from
              early MVP to production.
            </p>
            <div className="cv-contact-details">
              <span>
                <MapPin size={16} /> Kyiv, Ukraine · Remote
              </span>
              <a href={`mailto:${profile.email}`}>
                <Mail size={16} />
                {profile.email}
              </a>
              <a
                href={profile.telegram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Send size={16} /> t.me/ep1s0de
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} /> github.com/ipyatikhatko
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <CVNavigation />
      <div className="wrap cv-body">
        <aside className="cv-sidebar">
          <h2>Experience</h2>
          <p>From frontend foundations to full-stack ownership.</p>
          <nav aria-label="Experience timeline">
            {experience.map((job) => (
              <Link href={`#${job.id}`} key={job.id}>
                <span>{job.company}</span>
                <span>
                  {job.start} — {job.end}
                </span>
              </Link>
            ))}
          </nav>
          <a className="text-link" href={profile.pdf} download>
            <Download size={16} /> Save the PDF
          </a>
        </aside>
        <div className="cv-main">
          <section className="timeline" aria-label="Professional experience">
            <ol>
              {experience.map((job) => (
                <li key={job.id} className="timeline-item">
                  <article id={job.id} data-cv-section>
                    <div className="job-dates">
                      <time dateTime={job.dateTime}>{job.start}</time>
                      <span>— {job.end}</span>
                      {job.end === "Present" && (
                        <span className="current-label">Current role</span>
                      )}
                    </div>
                    <h2>{job.company}</h2>
                    <h3>{job.role}</h3>
                    <p className="job-intro">
                      <HighlightedText>{job.intro}</HighlightedText>
                    </p>
                    <ul className="job-bullets">
                      {job.bullets.map((bullet, index) => (
                        <li
                          key={bullet}
                          id={
                            job.id === "aim" && index === 0
                              ? "typed-apis"
                              : job.id === "b2b" && index === 0
                                ? "realtime-tables"
                                : job.id === "incode" && index === 2
                                  ? "mentoring"
                                  : undefined
                          }
                          tabIndex={-1}
                        >
                          <HighlightedText>{bullet}</HighlightedText>
                        </li>
                      ))}
                    </ul>
                    <ul
                      className="tags"
                      aria-label={`Skills at ${job.company}`}
                    >
                      {job.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {["b2b", "incode"].includes(job.id) && (
                      <p className="nda-note">
                        Selected client and product identities are confidential.
                      </p>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </section>
          <section
            id="skills"
            data-cv-section
            className="cv-detail-section"
            aria-labelledby="skills-title"
          >
            <h2 id="skills-title">Technical expertise</h2>
            <dl className="cv-skill-list">
              {expertise.map((group) => (
                <div key={group.title}>
                  <dt>{group.title}</dt>
                  <dd>
                    <HighlightedText>{group.items}</HighlightedText>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section
            id="strengths"
            data-cv-section
            className="cv-detail-section"
            aria-labelledby="strengths-title"
          >
            <h2 id="strengths-title">Engineering strengths</h2>
            <p className="mo-wh__text">
              I take ownership of <strong>architecture</strong>, support
              engineers through mentoring and code review, and evolve early
              product concepts into maintainable production systems.
            </p>
            <dl className="strength-list">
              <div>
                <dt>Technical leadership</dt>
                <dd>
                  Architecture ownership, delegation, code review, mentoring and
                  handover.
                </dd>
              </div>
              <div>
                <dt>Product delivery</dt>
                <dd>
                  Evolving underspecified concepts into MVPs, then redesigning
                  for maintainability and production use.
                </dd>
              </div>
              <div>
                <dt>Engineering modernization</dt>
                <dd>
                  OpenAPI contracts, flexible authorization, reusable UI
                  infrastructure and selective deployment pipelines.
                </dd>
              </div>
            </dl>
            <p>
              I use AI-assisted development for structured planning,
              implementation and review.
            </p>
          </section>
          <section
            id="education"
            data-cv-section
            className="cv-detail-section"
            aria-labelledby="education-title"
          >
            <h2 id="education-title">Education</h2>
            <h3>Professional Junior Bachelor in Software Engineering</h3>
            <p>
              Professional College “Osvita”, Open International University of
              Human Development “Ukraine”
            </p>
            <span className="education-state">
              In progress · Distance learning
            </span>
          </section>
        </div>
      </div>
      <ContactSection />
    </main>
  );
}
