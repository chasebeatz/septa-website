import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Live Chat & Human Handover | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function HumanHandoverPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Septa AI / Features</div>
          <h1>Automate what you can. Keep the human connection.</h1>
          <p>
            Route complex conversations to your team with the history and
            context they need to pick up where automation leaves off.
          </p>
          <Link className="btn" href="/contact">
            Book a demo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Built for your business</div>
          <h2>Live Chat &amp; Human Handover</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Conversation history</h3>
              <p>
                Explore how conversation history can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Human support</h3>
              <p>
                Explore how human support can fit your customer conversations
                and operational needs.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Faster issue resolution</h3>
              <p>
                Explore how faster issue resolution can fit your customer
                conversations and operational needs.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Same-channel experience</h3>
              <p>
                Explore how same-channel experience can fit your customer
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
