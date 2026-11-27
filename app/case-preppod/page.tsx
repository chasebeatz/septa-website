import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Preppod case study | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function CasePreppodPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Education / Case study</div>
          <h1>Preppod</h1>
          <p>Music education, made connected.</p>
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
              Preppod needed a music-focused learning platform with course
              creation, enrollment, secure payments, and progress analytics.
            </p>
            <h2>Our solution</h2>
            <p>
              A responsive website and adaptive LMS serving learners, parents,
              instructors, and administrators.
            </p>
            <h2>What we built</h2>
            <ul>
              <li>Public website</li>
              <li>Learning management system</li>
              <li>Role-based dashboards</li>
              <li>Payments and progress tracking</li>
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
