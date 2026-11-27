import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Talent Solutions | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function TalentSolutionsPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Talent Solutions</div>
          <h1>Hiring designed to fuel your vision.</h1>
          <p>
            We take the hassle out of hiring, payroll, and employee benefits
            management, allowing businesses to focus on growth and innovation.
            Connect with skilled professionals while Septa supports workforce
            management.
          </p>
          <Link className="btn" href="/contact">
            Hire top tech talent <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Core services</div>
          <h2>Built around your needs.</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Pre-vetted Talent</h3>
              <p>
                Access professionals across technology disciplines, screened for
                relevant skills and expertise.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Tailored Recruitment</h3>
              <p>
                Find the right fit for full-time, contract, and project-based
                opportunities.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Payroll Management</h3>
              <p>
                Support for salary processing, tax deductions, and compliance.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Employee Benefits</h3>
              <p>
                Administration of HMO, pensions, insurance, and employee
                welfare.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="light">
        <div className="wrap">
          <div className="eyebrow">Our process</div>
          <h2>A clear path forward.</h2>
          <div className="stack">
            <div className="step">
              <span>01</span>
              <div>
                <h3>Discovery &amp; needs assessment</h3>
                <p>
                  Understand your business, culture, and specific hiring needs.
                </p>
              </div>
            </div>
            <div className="step">
              <span>02</span>
              <div>
                <h3>Talent sourcing &amp; screening</h3>
                <p>
                  Source candidates and conduct screening, assessments, and
                  background checks.
                </p>
              </div>
            </div>
            <div className="step">
              <span>03</span>
              <div>
                <h3>Client interviews &amp; selection</h3>
                <p>
                  Present matched candidates and support your selection process.
                </p>
              </div>
            </div>
            <div className="step">
              <span>04</span>
              <div>
                <h3>Onboarding &amp; integration</h3>
                <p>
                  Coordinate contracts, payroll setup, and employee benefits.
                </p>
              </div>
            </div>
            <div className="step">
              <span>05</span>
              <div>
                <h3>Ongoing support</h3>
                <p>Manage workforce needs with visibility and reporting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="eyebrow">Who we serve</div>
          <h2>From ambition to scale.</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Startups</h3>
              <p>Build a focused foundation for your next stage.</p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>SMEs</h3>
              <p>
                Improve systems and access expertise as your business grows.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Enterprises</h3>
              <p>Align teams, operations, and technology at scale.</p>
            </article>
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
