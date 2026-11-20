import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Natural Language Processing | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function LanguageIntelligencePage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Septa AI / Features</div>
          <h1>Understand intent, beyond keywords.</h1>
          <p>
            Help customers communicate naturally, including casual phrases,
            slang, and typos.
          </p>
          <Link className="btn" href="/contact">
            Book a demo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Built for your business</div>
          <h2>Natural Language Processing</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Natural language understanding</h3>
              <p>
                Explore how natural language understanding can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Contextual replies</h3>
              <p>
                Explore how contextual replies can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Multiple question styles</h3>
              <p>
                Explore how multiple question styles can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Less repetition</h3>
              <p>
                Explore how less repetition can fit your customer conversations
                and operational needs.
              </p>
            </article>
            <article className="card">
              <small>05</small>
              <h3>Smoother conversations</h3>
              <p>
                Explore how smoother conversations can fit your customer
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
