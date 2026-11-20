import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our services | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function ServicesPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Our expertise</div>
          <h1>
            Technology for your
            <br />
            next chapter.
          </h1>
          <p>
            From startups to enterprises, we craft custom software solutions,
            provide tech talent, and help organizations build for the future.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">What we do</div>
          <h2>One partner. Connected expertise.</h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Septa Agentic AI</h3>
              <p>
                Automate conversations and customer journeys across your
                channels.
              </p>
              <Link href="/septa-ai">Explore Septa Agentic AI ↗</Link>
            </article>
            <article className="card">
              <small>02</small>
              <h3>AI Product Development</h3>
              <p>
                We design and deliver AI-powered digital products that solve
                real problems and scale with your business. Our approach
                combines product thinking, engineering, and artificial
                intelligence to create systems that learn, adapt, and improve
                over time.
              </p>
              <Link href="/product-development">
                Explore AI Product Development ↗
              </Link>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Workflow Automation</h3>
              <p>
                Manual processes slow you down. Septa designs automation that
                cuts costs, saves time, and reduces errors, without disrupting
                your current operations.
              </p>
              <Link href="/workflow-automation">
                Explore Workflow Automation ↗
              </Link>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Digital Transformation</h3>
              <p>
                We help businesses modernize the way they operate and grow.
                Outdated systems are replaced with powerful digital solutions
                that increase efficiency, cut costs, and elevate customer
                experiences.
              </p>
              <Link href="/digital-transformation">
                Explore Digital Transformation ↗
              </Link>
            </article>
            <article className="card">
              <small>05</small>
              <h3>Observability &amp; Monitoring</h3>
              <p>
                Downtime and performance issues cost money and trust. We provide
                real-time visibility into your systems so you can detect,
                respond, and fix problems before they impact customers.
              </p>
              <Link href="/observability-monitoring">
                Explore Observability &amp; Monitoring ↗
              </Link>
            </article>
            <article className="card">
              <small>06</small>
              <h3>Talent Solutions</h3>
              <p>
                We take the hassle out of hiring, payroll, and employee benefits
                management, allowing businesses to focus on growth and
                innovation. Connect with skilled professionals while Septa
                supports workforce management.
              </p>
              <Link href="/talent-solutions">Explore Talent Solutions ↗</Link>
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
