import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Workflow Automation | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function WorkflowAutomationPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Workflow Automation</div>
          <h1>Work smarter. Make room for what matters.</h1>
          <p>
            Manual processes slow you down. Septa designs automation that cuts
            costs, saves time, and reduces errors, without disrupting your
            current operations.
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
              <h3>Business Process Automation</h3>
              <p>
                Streamlined internal and customer-facing workflows tailored to
                your operations.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Custom Automation Tools</h3>
              <p>
                Scripts and systems designed for your specific needs and data
                flows.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>System Integration</h3>
              <p>
                Connect apps, databases, and tools for seamless information
                exchange.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Repetitive Task Elimination</h3>
              <p>
                Free your team from low-value manual work to focus on strategy
                and service.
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
                <h3>Discover</h3>
                <p>Understand current processes and identify bottlenecks.</p>
              </div>
            </div>
            <div className="step">
              <span>02</span>
              <div>
                <h3>Design</h3>
                <p>Map workflows and agree on integration requirements.</p>
              </div>
            </div>
            <div className="step">
              <span>03</span>
              <div>
                <h3>Deliver</h3>
                <p>
                  Introduce automation in phases and validate each workflow.
                </p>
              </div>
            </div>
            <div className="step">
              <span>04</span>
              <div>
                <h3>Improve</h3>
                <p>Monitor results and refine the process.</p>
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
