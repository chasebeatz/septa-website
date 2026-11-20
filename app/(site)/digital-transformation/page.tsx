import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Digital Transformation | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function DigitalTransformationPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Digital Transformation</div>
          <h1>Transform how your business works and grows.</h1>
          <p>
            We help businesses modernize the way they operate and grow. Outdated
            systems are replaced with powerful digital solutions that increase
            efficiency, cut costs, and elevate customer experiences.
          </p>
          <Link className="btn" href="/contact">
            Build with us <span aria-hidden="true">↗</span>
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
              <h3>Process Modernization</h3>
              <p>
                Replace outdated workflows with scalable, technology-driven
                systems.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Cloud Migration</h3>
              <p>
                Move operations to flexible cloud environments that support
                growth.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Data Intelligence</h3>
              <p>
                Turn raw information into clear insights and strategic
                decisions.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Customer Experience Upgrades</h3>
              <p>Improve websites, mobile apps, and service portals.</p>
            </article>
            <article className="card">
              <small>05</small>
              <h3>Change Management Support</h3>
              <p>
                Support adoption through training, process alignment, and
                ongoing help.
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
                <h3>Assess</h3>
                <p>Understand your business and technology landscape.</p>
              </div>
            </div>
            <div className="step">
              <span>02</span>
              <div>
                <h3>Plan</h3>
                <p>Prioritize opportunities and define a practical roadmap.</p>
              </div>
            </div>
            <div className="step">
              <span>03</span>
              <div>
                <h3>Modernize</h3>
                <p>
                  Implement the right systems and support your team through
                  change.
                </p>
              </div>
            </div>
            <div className="step">
              <span>04</span>
              <div>
                <h3>Optimize</h3>
                <p>Track outcomes and improve the experience.</p>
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
