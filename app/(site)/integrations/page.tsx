import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Seamless Integrations | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function IntegrationsPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Septa AI / Features</div>
          <h1>Connect everything that powers your business.</h1>
          <p>
            Link Septa with your CRM, email tools, and support systems so data
            flows and teams work in one connected environment.
          </p>
          <Link className="btn" href="/contact">
            Book a demo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Built for your business</div>
          <h2>Seamless Integrations</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Customer data synchronization</h3>
              <p>
                Explore how customer data synchronization can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Workflow actions</h3>
              <p>
                Explore how workflow actions can fit your customer conversations
                and operational needs.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Shared context</h3>
              <p>
                Explore how shared context can fit your customer conversations
                and operational needs.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>APIs and webhooks</h3>
              <p>
                Explore how apis and webhooks can fit your customer
                conversations and operational needs.
              </p>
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
