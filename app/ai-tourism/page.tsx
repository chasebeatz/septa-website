import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tourism AI solutions | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function AiTourismPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Septa AI / Tourism</div>
          <h1>
            Smarter conversations.
            <br />
            Built for tourism.
          </h1>
          <p>
            Connect reservation systems to support availability enquiries,
            travel recommendations, and booking journeys.
          </p>
          <Link className="btn" href="/contact">
            Request a demo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Customer journeys, connected</div>
          <h2>Make every interaction count.</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Booking enquiries</h3>
              <p>
                Bring booking enquiries into a connected customer journey with
                Septa AI.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Travel recommendations</h3>
              <p>
                Bring travel recommendations into a connected customer journey
                with Septa AI.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Availability updates</h3>
              <p>
                Bring availability updates into a connected customer journey
                with Septa AI.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Post-stay communication</h3>
              <p>
                Bring post-stay communication into a connected customer journey
                with Septa AI.
              </p>
            </article>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="banner">
          <div className="eyebrow">From possibility to progress</div>
          <h2>Let’s explore your use case.</h2>
          <p>
            Tell us about your channels, systems, and customer journeys. We’ll
            help define the right approach.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </>
  );
}
