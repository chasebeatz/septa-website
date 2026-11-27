import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Septa LMS case study | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function CaseSeptaLmsPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Education / Case study</div>
          <h1>Septa LMS</h1>
          <p>A platform for practical, industry-ready learning.</p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">The challenge</div>
          <h2>A clear problem to solve.</h2>
          <div className="reading">
            <p>
              Septa needed a flexible platform for coding-focused courses and
              useful learner performance analytics.
            </p>
            <h2>Our solution</h2>
            <p>
              A custom LMS combining course delivery, assessments, project
              submission, instructor feedback, and cohort analytics.
            </p>
            <h2>What we built</h2>
            <ul>
              <li>Learner portal</li>
              <li>Instructor dashboard</li>
              <li>Admin console</li>
              <li>Performance analytics</li>
            </ul>
            <h2>How we worked</h2>
            <p>
              Discovery and planning, product design, stakeholder alignment,
              iterative development, product demonstrations, and testing before
              deployment.
            </p>
            <Link href="/case-studies">← Back to case studies</Link>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="banner">
          <div className="eyebrow">From possibility to progress</div>
          <h2>Let’s Build What’s Next, Together!</h2>
          <p>
            Whether you need an AI-powered product, smarter workflows, or
            complete product development, Septa is your partner for building the
            future.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </>
  );
}
