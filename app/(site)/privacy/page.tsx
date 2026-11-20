import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy information | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function PrivacyPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Privacy</div>
          <h1>
            Your enquiry stays
            <br />
            on your device.
          </h1>
          <p>This static version does not send enquiry data to a server.</p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <section>
        <div className="wrap">
          <div className="eyebrow">About this version</div>
          <h2>Clear about your data.</h2>
          <div className="reading">
            <p>
              The contact form creates a text file in your browser when you
              choose to download your enquiry. It does not store your entries in
              local storage or transmit them to Septa. No analytics, tracking
              scripts, external fonts, or third-party media are loaded by this
              website.
            </p>
            <p>
              External social links open third-party websites with their own
              privacy practices. This page describes the delivered static
              website; an approved company privacy policy is needed before
              adding a form provider, analytics, or other data-processing
              services.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
