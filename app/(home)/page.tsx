import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Automate conversations. Build what’s next. | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function HomePage() {
  return (
    <>
      <div className="wrap">
        <div className="hero" id="home">
          <div>
            <div className="eyebrow">Ideas into impact</div>
            <h1 id="hero-title">
              Big ambitions.
              <br />
              Intelligent solutions.
              <br />
              <em>Built together.</em>
            </h1>
            <p id="hero-description">
              From your first idea to your next breakthrough. Build intelligent
              products, automate customer conversations, and find the talent to
              bring your vision to life.
            </p>
            <div className="actions">
              <Link className="btn" id="hero-primary" href="/contact">
                Build with us <span>↗</span>
              </Link>
              <Link className="btn outline" href="/services">
                Explore our expertise <span>↓</span>
              </Link>
            </div>
            <div className="hero-foot">
              HUMAN CREATIVITY. &nbsp; TECHNOLOGY WITHOUT LIMITS.
            </div>
          </div>
          <div
            className="art"
            role="img"
            aria-label="An abstract green digital planet surrounded by orbital rings"
          >
            <div className="orb"></div>
            <div className="ring"></div>
            <div className="ring two"></div>
            <div className="tag t1">✧ &nbsp; INTELLIGENCE, APPLIED.</div>
            <div className="tag t2">↗ &nbsp; YOUR NEXT CHAPTER</div>
            <span className="cross">✳</span>
            <small>IMAGINE / ENGINEER / EVOLVE</small>
          </div>
        </div>
        <div className="ticker">
          <span>ONE PARTNER. MORE POSSIBILITIES.</span>
          <b>AI-powered conversations</b>
          <span>✦</span>
          <b>Intelligent products</b>
          <span>✦</span>
          <b>Exceptional talent</b>
        </div>
      </div>
      <section className="light">
        <div className="wrap">
          <div className="eyebrow">The Septa advantage</div>
          <h2>
            Intelligence meets
            <br />
            real-world impact.
          </h2>
          <p style={{ maxWidth: "750px" }}>
            Septa combines modern engineering, product innovation, and
            AI-powered insights to help organizations scale faster, simplify
            complexity, and capture opportunities with confidence.
          </p>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Intelligent by Design</h3>
              <p>
                AI-driven solutions tailored to your goals, never
                one-size-fits-all.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Built to Scale</h3>
              <p>
                Flexible products and systems designed to grow with your
                business.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Human-Centered Technology</h3>
              <p>
                Smart automation powered by human insight for better decisions.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Delivery You Can Trust</h3>
              <p>
                Agile execution with transparency, reliability, and measurable
                results.
              </p>
            </article>
            <article className="card">
              <small>05</small>
              <h3>Proactive, End-to-End Support</h3>
              <p>
                Handle requests, resolve issues, and keep your product running
                smoothly.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">01 / Our expertise</div>
              <h2>
                The right expertise.
                <br />
                At every turning point.
              </h2>
            </div>
            <p>
              A connected approach to building products, improving operations,
              and growing your team.
            </p>
          </div>
          <Link className="service" href="/septa-ai">
            <span className="num">01</span>
            <h3>Septa Agentic AI</h3>
            <p>
              Smarter conversations and end-to-end customer journeys across your
              channels.
            </p>
            <span className="service-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service" href="/product-development">
            <span className="num">02</span>
            <h3>AI Product Development</h3>
            <p>
              Intelligent, user-focused products, from your first idea to
              market-ready launch.
            </p>
            <span className="service-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service" href="/workflow-automation">
            <span className="num">03</span>
            <h3>Workflow Automation</h3>
            <p>
              Connect your processes and free your teams from repetitive work.
            </p>
            <span className="service-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service" href="/digital-transformation">
            <span className="num">04</span>
            <h3>Digital Transformation</h3>
            <p>
              Modernize systems and elevate the way your business works and
              grows.
            </p>
            <span className="service-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service" href="/observability-monitoring">
            <span className="num">05</span>
            <h3>Observability &amp; Monitoring</h3>
            <p>
              Keep your systems reliable with real-time visibility and
              actionable insights.
            </p>
            <span className="service-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link className="service" href="/talent-solutions">
            <span className="num">06</span>
            <h3>Talent Solutions</h3>
            <p>The right expertise, right when your business needs it.</p>
            <span className="service-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="eyebrow">Our partners</div>
          <h2>Better, together.</h2>
          <div className="partners">
            <span>Enyata</span>
            <span>Chinat Group</span>
            <span>Halogen Group</span>
            <span>MTN</span>
            <span>Preppod</span>
            <span>Atos</span>
            <span>Blusalt</span>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="eyebrow">What our clients say</div>
          <h2>Built on partnership.</h2>
          <blockquote className="quote">
            “Their expertise transformed our idea into a world-class solution
            and positioned Preppod as a leader in digital education.”
            <cite>— Preppod Team</cite>
          </blockquote>
          <Link href="/case-studies">Explore the work behind the words ↗</Link>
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
