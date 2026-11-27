import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function CareersPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Build your next chapter</div>
          <h1>
            Good people.
            <br />
            Meaningful possibilities.
          </h1>
          <p>
            Join a community that values creativity, collaboration, and
            continuous learning. At Septa, talented individuals are the driving
            force behind what we build.
          </p>
          <Link className="btn" href="/contact">
            Register your interest <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">Our culture</div>
          <h2>
            An environment where
            <br />
            people and ideas thrive.
          </h2>
          <div className="grid">
            <article className="card">
              <small>01</small>
              <h3>Collaboration &amp; Curiosity</h3>
              <p>
                Every perspective matters. Together, we keep asking what’s
                possible.
              </p>
            </article>
            <article className="card">
              <small>02</small>
              <h3>Creativity in Action</h3>
              <p>
                Solve meaningful challenges with creativity and practical
                innovation.
              </p>
            </article>
            <article className="card">
              <small>03</small>
              <h3>Growth Mindset</h3>
              <p>Keep learning, experimenting, and taking ownership.</p>
            </article>
            <article className="card">
              <small>04</small>
              <h3>Integrity &amp; Transparency</h3>
              <p>Build trust through honesty and openness.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="light">
        <div className="wrap">
          <div className="eyebrow">Our hiring process</div>
          <h2>Clear steps. Human conversations.</h2>
          <div className="stack">
            <div className="step">
              <span>01</span>
              <div>
                <h3>Application review</h3>
                <p>
                  We review your resume and portfolio to understand your skills
                  and experience.
                </p>
              </div>
            </div>
            <div className="step">
              <span>02</span>
              <div>
                <h3>Introductory conversation</h3>
                <p>
                  Discuss your background, career goals, and interest in Septa.
                </p>
              </div>
            </div>
            <div className="step">
              <span>03</span>
              <div>
                <h3>Assessment &amp; technical interview</h3>
                <p>
                  Explore relevant challenges and your approach to
                  problem-solving.
                </p>
              </div>
            </div>
            <div className="step">
              <span>04</span>
              <div>
                <h3>Final interview</h3>
                <p>
                  Align on goals, expectations, and opportunities to contribute.
                </p>
              </div>
            </div>
            <div className="step">
              <span>05</span>
              <div>
                <h3>Offer &amp; onboarding</h3>
                <p>A guided experience to help you integrate into the team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="eyebrow">Opportunities</div>
          <h2>Bring your perspective.</h2>
          <p>
            Roles listed in the supplied brief. Contact the team to confirm
            current availability.
          </p>
          <details>
            <summary>Sales Manager</summary>
            <p>
              A background in business or marketing, sales experience with 2–3+
              years in management, strong leadership, communication, CRM, and
              sales analytics skills.
            </p>
            <Link
              className="btn"
              href="/contact?service=Career%20enquiry&role=Sales%20Manager"
            >
              Enquire about this role <span aria-hidden="true">↗</span>
            </Link>
          </details>
          <details>
            <summary>Digital Marketing Specialist</summary>
            <p>
              2–3 years of digital marketing experience, with skills in
              advertising platforms, SEO/SEM, email marketing, analytics,
              content, and campaign management.
            </p>
            <Link
              className="btn"
              href="/contact?service=Career%20enquiry&role=Digital%20Marketing%20Specialist"
            >
              Enquire about this role <span aria-hidden="true">↗</span>
            </Link>
          </details>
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
