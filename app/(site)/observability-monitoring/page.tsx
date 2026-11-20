import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Observability & Monitoring | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function ObservabilityMonitoringPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Observability &amp; Monitoring</div>
          <h1>Fix issues before they impact customers.</h1>
          <p>
            Downtime and performance issues cost money and trust. We provide
            real-time visibility into your systems so you can detect, respond,
            and fix problems before they impact customers.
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
              <h3>Real-Time Monitoring</h3>
              <p>
                Continuous tracking of system performance, uptime, and security.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Log Management</h3>
              <p>Centralized logs for faster analysis and troubleshooting.</p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Performance Optimization</h3>
              <p>Identify and resolve bottlenecks before they escalate.</p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Dashboards &amp; Reporting</h3>
              <p>
                Clear, actionable insights for technical and business teams.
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
                <h3>Understand</h3>
                <p>
                  Review infrastructure, dependencies, and critical user
                  journeys.
                </p>
              </div>
            </div>
            <div className="step">
              <span>02</span>
              <div>
                <h3>Instrument</h3>
                <p>Configure useful metrics, logs, dashboards, and alerts.</p>
              </div>
            </div>
            <div className="step">
              <span>03</span>
              <div>
                <h3>Respond</h3>
                <p>
                  Investigate issues with the context needed to find root
                  causes.
                </p>
              </div>
            </div>
            <div className="step">
              <span>04</span>
              <div>
                <h3>Refine</h3>
                <p>
                  Improve monitoring as systems and operational needs change.
                </p>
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
