import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "No-Code Chatbot Builder | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function NoCodeBuilderPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Septa AI / Features</div>
          <h1>Build your AI chatbot in minutes.</h1>
          <p>
            Create, customize, and launch your chatbot with a visual builder.
            Add questions, automate replies, and publish flows across your
            channels.
          </p>
          <Link className="btn" href="/contact">
            Book a demo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Built for your business</div>
          <h2>No-Code Chatbot Builder</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Visual flow designer</h3>
              <p>
                Explore how visual flow designer can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Pre-built templates</h3>
              <p>
                Explore how pre-built templates can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Real-time preview</h3>
              <p>
                Explore how real-time preview can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Multi-channel deployment</h3>
              <p>
                Explore how multi-channel deployment can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>05</small>
              <h3>Team collaboration</h3>
              <p>
                Explore how team collaboration can fit your customer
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
