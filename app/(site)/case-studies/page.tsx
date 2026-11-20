import type { Metadata } from "next";
import CaseStudyGrid from "@/components/CaseStudyGrid";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case studies | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Our work</div>
          <h1>
            Ideas made useful.
            <br />
            Impact made tangible.
          </h1>
          <p>
            Explore the products, platforms, and experiences built with Septa.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Selected projects</div>
          <h2>Built around real challenges.</h2>
          <CaseStudyGrid />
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
