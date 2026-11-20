import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Smart AI Engine | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function SmartAiEnginePage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Septa AI / Features</div>
          <h1>Smarter conversations powered by generative AI.</h1>
          <p>
            Upload FAQs or service information to help Septa AI respond with the
            context and tone of your business.
          </p>
          <Link className="btn" href="/contact">
            Book a demo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Built for your business</div>
          <h2>Smart AI Engine</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Business knowledge</h3>
              <p>
                Explore how business knowledge can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Context-aware conversations</h3>
              <p>
                Explore how context-aware conversations can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Lead handling</h3>
              <p>
                Explore how lead handling can fit your customer conversations
                and operational needs.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Brand tone and personality</h3>
              <p>
                Explore how brand tone and personality can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>05</small>
              <h3>Continuous refinement</h3>
              <p>
                Explore how continuous refinement can fit your customer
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
