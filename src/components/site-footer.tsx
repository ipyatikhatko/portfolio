import Link from "@/components/transition-link";
import { Mail, Github, Download, Send } from "lucide-react";
import { profile } from "@/lib/profile";
export function ContactSection() {
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap contact-layout">
        <h2 id="contact-title">Good software starts with a conversation.</h2>
        <div className="contact-copy">
          <p>
            Hiring an engineer or building a product? Tell me about the team,
            the challenge, and where you want to take it.
          </p>
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            <Mail size={18} /> Contact Ilya
          </a>
          <a
            className="telegram-link"
            href={profile.telegram}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={16} /> Message on Telegram
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="contact-address" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  );
}
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link href="/" className="footer-name">
          Ilya Pyatikhatko
          <span>Full-stack software engineer · Kyiv, Ukraine</span>
        </Link>
        <div className="footer-links">
          <a href={profile.telegram} target="_blank" rel="noopener noreferrer">
            <Send size={16} /> Telegram
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <Github size={16} /> GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={profile.pdf} download>
            <Download size={16} /> Download CV
          </a>
          <a href={`mailto:${profile.email}`}>
            <Mail size={16} /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}
