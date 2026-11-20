import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Product Development | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function ProductDevelopmentPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">AI Product Development</div>
          <h1>Web, Mobile &amp; AI Product Development</h1>
          <p>
            We design and deliver AI-powered digital products that solve real
            problems and scale with your business. Our approach combines product
            thinking, engineering, and artificial intelligence to create systems
            that learn, adapt, and improve over time.
          </p>
          <Link className="btn" href="/contact">
            Build with us <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Core services</div>
          <h2>Built around your needs.</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>UI/UX Design</h3>
              <p>
                User research, prototyping, and testing that turn complex
                systems into intuitive experiences.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Web Development</h3>
              <p>
                Scalable web platforms built for performance, security, and
                seamless API integration.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Mobile App Development</h3>
              <p>
                Performance and usability across iOS, Android, and
                cross-platform environments.
              </p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>AI &amp; Machine Learning Integration</h3>
              <p>
                Intelligent features that enable automation, prediction, and
                smarter decisions.
              </p>
            </article>
            <article className="card">
              <small>05</small>
              <h3>End-to-End Delivery</h3>
              <p>From ideation to deployment and continuous optimization.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="light">
        <div className="wrap">
          <div className="eyebrow">Our process</div>
          <h2>A clear path forward.</h2>
          <div className="stack">
            <div className="step">
              <span>01</span>
              <div>
                <h3>First contact call</h3>
                <p>
                  Align on your vision, use case, and the value your product
                  should create.
                </p>
              </div>
            </div>
            <div className="step">
              <span>02</span>
              <div>
                <h3>Business &amp; technical workshop</h3>
                <p>
                  Define objectives, requirements, data availability, timelines,
                  and milestones.
                </p>
              </div>
            </div>
            <div className="step">
              <span>03</span>
              <div>
                <h3>Service agreement</h3>
                <p>
                  Agree on delivery standards, performance, data handling, and
                  support.
                </p>
              </div>
            </div>
            <div className="step">
              <span>04</span>
              <div>
                <h3>Design framework</h3>
                <p>
                  Shape wireframes, user journeys, and high-fidelity interfaces.
                </p>
              </div>
            </div>
            <div className="step">
              <span>05</span>
              <div>
                <h3>Development &amp; quality assurance</h3>
                <p>
                  Build the frontend, APIs, and integrations; test performance
                  and system behavior.
                </p>
              </div>
            </div>
            <div className="step">
              <span>06</span>
              <div>
                <h3>Deployment &amp; support</h3>
                <p>
                  Validate in staging, launch, monitor, and improve through user
                  feedback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="eyebrow">Who we serve</div>
          <h2>From ambition to scale.</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Startups</h3>
              <p>Build a focused foundation for your next stage.</p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>SMEs</h3>
              <p>
                Improve systems and access expertise as your business grows.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Enterprises</h3>
              <p>Align teams, operations, and technology at scale.</p>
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
