import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "TOVIRI case study | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function CaseToviriPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Travel / Case study</div>
          <h1>TOVIRI</h1>
          <p>A thoughtful companion for every journey.</p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">The challenge</div>
          <h2>A clear problem to solve.</h2>
          <div className="reading">
            <p>
              TOVIRI needed to bring itinerary planning, transport options,
              safety tools, and subscriptions into a simple travel experience.
            </p>
            <h2>Our solution</h2>
            <p>
              A mobile travel assistant combining AI itinerary creation,
              location-sharing tools, transport integration, and subscription
              access.
            </p>
            <h2>What we built</h2>
            <ul>
              <li>Mobile travel assistant</li>
              <li>AI itinerary engine</li>
              <li>Safety features</li>
              <li>Payments and subscription access</li>
            </ul>
            <h2>How we worked</h2>
            <p>
              Discovery and planning, product design, stakeholder alignment,
              iterative development, product demonstrations, and testing before
              deployment.
            </p>
            <Link href="/case-studies">← Back to case studies</Link>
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
