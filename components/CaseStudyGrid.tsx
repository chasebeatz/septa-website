"use client";

import Link from "next/link";
import { useState } from "react";

const filters = [
  "All",
  "Education",
  "Operations",
  "Security",
  "Travel",
] as const;

const caseStudies = [
  {
    category: "Security",
    visual: "Halogen Group",
    title: "A modern digital presence for a security leader.",
    summary:
      "A responsive website with clear service categories, resources, a secure extranet, and customer support integration.",
    href: "/case-halogen",
  },
  {
    category: "Operations",
    visual: "EHCC Clock-In App",
    alt: true,
    title: "A clearer picture of participation.",
    summary:
      "A web and mobile attendance platform with geofencing, real-time dashboards, punctuality tracking, and reporting.",
    href: "/case-ehcc",
  },
  {
    category: "Education",
    visual: "Preppod",
    title: "Music education, made connected.",
    summary:
      "A responsive website and adaptive LMS serving learners, parents, instructors, and administrators.",
    href: "/case-preppod",
  },
  {
    category: "Education",
    visual: "Septa LMS",
    alt: true,
    title: "A platform for practical, industry-ready learning.",
    summary:
      "A custom LMS combining course delivery, assessments, project submission, instructor feedback, and cohort analytics.",
    href: "/case-septa-lms",
  },
  {
    category: "Travel",
    visual: "TOVIRI",
    title: "A thoughtful companion for every journey.",
    summary:
      "A mobile travel assistant combining AI itinerary creation, location-sharing tools, transport integration, and subscription access.",
    href: "/case-toviri",
  },
];

export default function CaseStudyGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const visible = caseStudies.filter((s) => active === "All" || s.category === active);

  return (
    <>
      <div className="filter" role="group" aria-label="Filter case studies">
        {filters.map((filter) => (
          <button
            key={filter}
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      {/* Re-keyed on change so the matching cards animate back in. */}
      <div className="grid filtered" key={active}>
        {visible.map((study, i) => (
          <article
            key={study.href}
            className="card"
            data-category={study.category}
            style={{ "--i": i } as React.CSSProperties}
          >
            <div className={study.alt ? "case-visual alt" : "case-visual"} aria-hidden="true">
              <span>{study.visual}</span>
            </div>
            <p className="sample">{study.category}</p>
            <h3>{study.title}</h3>
            <p>{study.summary}</p>
            <Link href={study.href}>Read case study ↗</Link>
          </article>
        ))}
      </div>
    </>
  );
}
