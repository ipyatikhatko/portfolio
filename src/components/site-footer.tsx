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
        <h2 id="contact-title">Have a strange idea?<br /><span>Let’s build it.</span></h2>
        <div className="contact-copy">
          <p>
            A new product, a tricky interface, a system that needs a fresh pair
            of eyes. Tell me what you’re thinking.
          </p>
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            <Mail size={18} /> Start a conversation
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
          <span>Creative developer & product builder · Kyiv, Ukraine</span>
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
