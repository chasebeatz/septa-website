import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About us | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function AboutPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Who we are</div>
          <h1>
            Your partner for trusted,
            <br />
            future-ready technology.
          </h1>
          <p>
            At Septa, we are more than a technology partner. We are an AI agency
            built for the enterprise era, blending artificial intelligence,
            product engineering, and workflow automation into solutions that
            deliver real business impact.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Our story</div>
          <h2>
            Where technology, talent,
            <br />
            and innovation converge.
          </h2>
          <div className="split">
            <p>
              We are a team of builders, innovators, and problem-solvers
              committed to shaping the future of work and technology. From
              AI-powered systems and SaaS platforms to talent solutions, we
              design and deliver products that create lasting impact.
            </p>
            <p>
              By combining creativity, technical expertise, and business
              insight, we provide solutions that drive growth, efficiency, and
              transformation for our clients.
            </p>
          </div>
        </div>
      </section>
      <section className="light">
        <div className="wrap">
          <div className="eyebrow">Our direction</div>
          <h2>People at the heart of technology.</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Our vision</h3>
              <p>To enhance and simplify human interaction with technology.</p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Our mission</h3>
              <p>
                Create intelligent solutions that simplify work, inspire growth,
                and unlock opportunities.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="eyebrow">Our values / SCRIBE</div>
          <h2>The principles behind the work.</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Simplicity</h3>
              <p>Make technology easier to use and understand.</p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Customer collaboration</h3>
              <p>Build with our clients, around their goals.</p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Relevance</h3>
              <p>Solve problems that matter.</p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Intelligent systems</h3>
              <p>Bring intelligence into useful, practical solutions.</p>
            </article>
            <article className="card">
              <small>05</small>
              <h3>Bold</h3>
              <p>Explore possibilities and challenge assumptions.</p>
            </article>
            <article className="card">
              <small>06</small>
              <h3>Excellence</h3>
              <p>Care about the quality of every experience.</p>
            </article>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="banner">
          <div className="eyebrow">From possibility to progress</div>
          <h2>Ready to build with AI?</h2>
          <p>
            Whether you are scaling with AI across your enterprise or just
            starting your journey, Septa is your partner for intelligent
            solutions that work.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </>
  );
}
