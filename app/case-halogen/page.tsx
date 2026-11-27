import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Halogen Group case study | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function CaseHalogenPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Security / Case study</div>
          <h1>Halogen Group</h1>
          <p>A modern digital presence for a security leader.</p>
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
              Halogen needed a responsive, intuitive, and brand-consistent
              website to communicate its services and support secure client
              engagement.
            </p>
            <h2>Our solution</h2>
            <p>
              A responsive website with clear service categories, resources, a
              secure extranet, and customer support integration.
            </p>
            <h2>What we built</h2>
            <ul>
              <li>Responsive public website</li>
              <li>Client extranet</li>
              <li>Resource library</li>
              <li>Live support</li>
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
