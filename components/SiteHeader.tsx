"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/septa-ai", label: "Septa AI" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/careers", label: "Careers" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Close the mobile menu on navigation and on Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Solid header once scrolled, hide while scrolling down, reading progress bar.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("--progress", String(max > 0 ? y / max : 0));
      setScrolled(y > 12);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const classes = [scrolled && "scrolled", hidden && !open && "tucked"].filter(Boolean).join(" ");

  return (
    <header className={classes || undefined}>
      <nav aria-label="Main navigation" className={open ? "open" : undefined}>
        <Link href="/" className="logo" aria-label="Septa home">
          <img className="brand-logo" src="/assets/septa-logo.svg" alt="Septa" width="145" height="48" />
        </Link>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className="nav-links">
          {links.map(({ href, label }, i) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              style={{ "--i": i } as React.CSSProperties}
            >
              {label}
            </Link>
          ))}
          <Link className="btn" href="/contact" style={{ "--i": links.length } as React.CSSProperties}>
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </nav>
      <span className="scroll-progress" ref={progressRef} aria-hidden="true" />
    </header>
  );
}
