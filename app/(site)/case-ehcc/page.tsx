import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EHCC Clock-In App case study | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function CaseEhccPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Operations / Case study</div>
          <h1>EHCC Clock-In App</h1>
          <p>A clearer picture of participation.</p>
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
              The church needed accurate attendance records, role-based access,
              punctuality tracking, and departmental insights.
            </p>
            <h2>Our solution</h2>
            <p>
              A web and mobile attendance platform with geofencing, real-time
              dashboards, punctuality tracking, and reporting.
            </p>
            <h2>What we built</h2>
            <ul>
              <li>Member mobile app</li>
              <li>Leadership web dashboard</li>
              <li>Geofenced attendance</li>
              <li>Role-based access</li>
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
