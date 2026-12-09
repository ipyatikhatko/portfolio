"use client";
import { useEffect, useState } from "react";
import Link from "@/components/transition-link";
const highlights = [
  {
    id: "aim",
    target: "typed-apis",
    title: "Architecture",
    detail: "Typed APIs & authorization",
  },
  {
    id: "b2b",
    target: "realtime-tables",
    title: "Real-time SaaS",
    detail: "MVP to production",
  },
  {
    id: "incode",
    target: "mentoring",
    title: "Leadership",
    detail: "Ownership & mentoring",
  },
  {
    id: "skills",
    target: "skills",
    title: "Technical skills",
    detail: "The full toolkit",
  },
  {
    id: "education",
    target: "education",
    title: "Education",
    detail: "Software engineering",
  },
];
export default function CVNavigation() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-cv-section]"),
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const target of targets)
        if (target.getBoundingClientRect().top <= line) current = target.id;
      setActive(current);
      const timeline = document.querySelector<HTMLElement>(".timeline");
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (line - rect.top) / rect.height),
        );
        timeline.style.setProperty("--timeline-progress", String(progress));
      }
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    update();
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <nav className="cv-highlights" aria-label="CV highlights">
      <div className="wrap highlights-inner">
        <span className="highlights-label">Jump to a highlight</span>
        <div className="highlight-links">
          {highlights.map((item) => (
            <Link
              key={item.id}
              href={`#${item.target}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              <span>{item.title}</span>
              <span className="highlight-detail">{item.detail}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
