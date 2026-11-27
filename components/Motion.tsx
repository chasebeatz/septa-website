"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Elements that animate in as they scroll into view.
const REVEAL = [
  "section .eyebrow",
  "section h2",
  "section .wrap > p",
  ".section-head p",
  ".card",
  ".step",
  ".service",
  ".banner",
  ".quote",
  "details",
  ".split > p",
  ".reading > *",
  ".feature-nav a",
  ".marquee",
  ".filter",
  ".contact-grid > *",
].join(",");

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Site-wide motion: scroll reveals, card spotlight + tilt, and hero parallax.
 * Content is fully visible without JavaScript; this only adds polish.
 */
export default function Motion() {
  const pathname = usePathname();

  // Scroll reveal, re-armed on every page.
  useEffect(() => {
    if (reducedMotion()) return;
    let observer: IntersectionObserver | undefined;
    const frame = requestAnimationFrame(() => {
      const main = document.getElementById("main");
      if (!main) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            observer?.unobserve(el);
            el.classList.add("is-in");
            // Drop reveal styles afterwards so hover transitions aren't delayed.
            setTimeout(() => {
              el.removeAttribute("data-reveal");
              el.classList.remove("is-in");
              el.style.removeProperty("--d");
            }, 1400);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      const fold = window.innerHeight * 0.9;
      main.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.closest(".page-hero, .hero")) return; // animated by CSS on load
        if (el.getBoundingClientRect().top < fold) return; // already on screen
        // Stagger siblings: cards in a grid cascade one after another.
        let index = 0;
        for (let s = el.previousElementSibling; s; s = s.previousElementSibling) {
          if (s.matches(REVEAL)) index++;
        }
        el.style.setProperty("--d", `${Math.min(index, 5) * 90}ms`);
        el.dataset.reveal = "";
        observer!.observe(el);
      });
    });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  // Pointer effects (fine pointers only): card glow + tilt, hero parallax.
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    let tilted: HTMLElement | null = null;

    const onMove = (event: PointerEvent) => {
      const target = event.target as Element;

      const glow = target.closest<HTMLElement>(".card, .banner, .service, .contact form");
      if (glow) {
        const r = glow.getBoundingClientRect();
        const x = event.clientX - r.left;
        const y = event.clientY - r.top;
        glow.style.setProperty("--mx", `${x}px`);
        glow.style.setProperty("--my", `${y}px`);
        if (glow.classList.contains("card")) {
          glow.style.setProperty("--ry", `${((x / r.width - 0.5) * 7).toFixed(2)}deg`);
          glow.style.setProperty("--rx", `${((0.5 - y / r.height) * 7).toFixed(2)}deg`);
          tilted = glow;
        }
      }
      if (tilted && tilted !== glow) {
        tilted.style.removeProperty("--rx");
        tilted.style.removeProperty("--ry");
        tilted = null;
      }

      const hero = target.closest<HTMLElement>(".hero, .page-hero");
      if (hero) {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--px", ((event.clientX - r.left) / r.width - 0.5).toFixed(3));
        hero.style.setProperty("--py", ((event.clientY - r.top) / r.height - 0.5).toFixed(3));
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
