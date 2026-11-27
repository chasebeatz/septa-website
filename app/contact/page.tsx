import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact us | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function ContactPage() {
  return (
    <>
      <section className="contact">
        <div className="wrap contact-grid">
          <div>
            <div className="eyebrow">Contact us</div>
            <h1>
              Ready to discover
              <br />
              your ideal
              <br />
              tech solution?
            </h1>
            <p>
              Whether you are automating business conversations, launching a new
              product, or scaling your team, we are here to make the journey
              seamless.
            </p>
            <p>Let’s turn ideas into impact so you can love what you build.</p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
