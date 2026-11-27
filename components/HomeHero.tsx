"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    label: "Overview",
    eyebrow: "Ideas into impact",
    title: (
      <>
        Big ambitions.
        <br />
        Intelligent solutions.
        <br />
        <em>Built together.</em>
      </>
    ),
    description:
      "From your first idea to your next breakthrough. Build intelligent products, automate customer conversations, and find the talent to bring your vision to life.",
    cta: "Build with us",
    href: "/contact",
  },
  {
    label: "Agentic AI",
    eyebrow: "Septa Agentic AI",
    title: (
      <>
        Automate end-to-end conversations with <em>Septa AI.</em>
      </>
    ),
    description:
      "From instant responses to automated end-to-end customer journeys, our AI solution helps your business deliver smarter and faster interactions across multiple channels.",
    cta: "Explore Septa AI",
    href: "/septa-ai",
  },
  {
    label: "Products",
    eyebrow: "AI product development",
    title: (
      <>
        Great products start with <em>great partnerships.</em>
      </>
    ),
    description:
      "We turn ideas into intelligent products that solve real problems, delight users, and drive growth, powered by smart strategy, thoughtful design, and AI-driven technology.",
    cta: "Build with us",
    href: "/product-development",
  },
  {
    label: "Talent",
    eyebrow: "Talent solutions",
    title: (
      <>
        Hiring designed to <em>fuel your vision.</em>
      </>
    ),
    description: "Connecting you with top tech talent to fuel innovation and accelerate growth.",
    cta: "Hire top tech talent",
    href: "/talent-solutions",
  },
];

const INTERVAL = 7000;

export default function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoplay, setAutoplay] = useState(false);

  // Autoplay only when the visitor hasn't asked for reduced motion.
  useEffect(() => {
    setAutoplay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!autoplay || paused) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [index, paused, autoplay]);

  const slide = slides[index];

  return (
    <div
      className="hero-copy"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero-slide" key={index}>
        <div className="eyebrow">{slide.eyebrow}</div>
        <h1>{slide.title}</h1>
        <p>{slide.description}</p>
        <div className="actions">
          <Link className="btn" href={slide.href}>
            {slide.cta} <span aria-hidden="true">↗</span>
          </Link>
          <Link className="btn outline" href="/services">
            Explore our expertise <span aria-hidden="true">↓</span>
          </Link>
        </div>
      </div>
      <div className="slide-tabs" role="group" aria-label="Choose a focus area">
        {slides.map((s, i) => (
          <button
            key={s.label}
            aria-pressed={i === index}
            className={i === index && autoplay && !paused ? "running" : undefined}
            style={{ "--duration": `${INTERVAL}ms` } as React.CSSProperties}
            onClick={() => setIndex(i)}
          >
            {s.label}
            <i aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="hero-foot">HUMAN CREATIVITY. &nbsp; TECHNOLOGY WITHOUT LIMITS.</div>
    </div>
  );
}
