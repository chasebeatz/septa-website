import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Insights | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function BlogPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Insights</div>
          <h1>
            Ideas worth
            <br />
            building on.
          </h1>
          <p>
            Perspectives on artificial intelligence, product development, and
            the future of work.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">From the team</div>
          <h2>New perspectives are on the way.</h2>
          <p>
            Articles will appear here once approved editorial content is
            available.
          </p>
          <Link className="btn" href="/services">
            Explore our expertise <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
