import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently asked questions | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function FaqPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Your questions</div>
          <h1>Let’s make things clearer.</h1>
          <p>
            Start here, or speak with our team about your specific requirements.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">FAQ</div>
          <h2>Working with Septa.</h2>
          <details>
            <summary>How do I start a project?</summary>
            <p>
              Share your idea through the contact page. Outline your goals,
              existing systems, and the kind of support you need.
            </p>
          </details>
          <details>
            <summary>Can I discuss a Septa AI demo?</summary>
            <p>
              Yes. Choose Agentic AI on the contact page and describe your use
              case and preferred channels.
            </p>
          </details>
          <details>
            <summary>Can Septa AI use my business information?</summary>
            <p>
              The brief describes training agents using FAQs, documents, product
              details, and service guides. Discuss your data and integration
              requirements during a demo.
            </p>
          </details>
          <details>
            <summary>Which channels are described in the brief?</summary>
            <p>
              WhatsApp, Facebook, Instagram, and web. Confirm channel
              availability and setup requirements with the team.
            </p>
          </details>
          <details>
            <summary>
              {" "}
              What are the setup timeline, supported languages, and support
              options?{" "}
            </summary>
            <p>
              These details are not specified in the supplied brief. The team
              can confirm them for your use case.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
