"use client";
import Link from "@/components/transition-link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
      if (event.key === "Tab") {
        const controls = Array.from(
          headerRef.current?.querySelectorAll<HTMLElement>("a, button") ?? [],
        );
        const first = controls[0],
          last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    const resize = () => {
      if (window.innerWidth > 600) setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const background = document.querySelectorAll("main, footer");
    background.forEach((element) => element.setAttribute("inert", ""));
    window.addEventListener("resize", resize);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("keydown", close);
      window.removeEventListener("resize", resize);
      background.forEach((element) => element.removeAttribute("inert"));
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);
  return (
    <header ref={headerRef} className="site-header">
      <div className="wrap nav-inner">
        <Link className="wordmark" href="/" aria-label="Ilya Pyatikhatko home">
          ilya<span>.p</span>
        </Link>
        <button
          ref={menuRef}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <Menu size={22} className="menu-icon menu-icon-open" aria-hidden="true" />
          <X size={22} className="menu-icon menu-icon-close" aria-hidden="true" />
        </button>
        <nav
          id="main-nav"
          className={open ? "main-nav is-open" : "main-nav"}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            aria-current={path === "/" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link href="/#work" onClick={() => setOpen(false)}>
            Work
          </Link>
          <Link href="/#approach" onClick={() => setOpen(false)}>Approach</Link>
          <Link
            href="/cv"
            aria-current={path === "/cv" ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            CV
          </Link>
          <Link className="btn btn-primary nav-contact" href="/#contact" onClick={() => setOpen(false)}>
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
