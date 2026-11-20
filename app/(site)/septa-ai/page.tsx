import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Septa Agentic AI | Septa",
  description:
    "Septa brings artificial intelligence, product engineering, and talent together to build future-ready technology.",
};

export default function SeptaAiPage() {
  return (
    <>
      <div className="wrap">
        <div className="page-hero">
          <div className="eyebrow">Septa Agentic AI</div>
          <h1>
            Build smarter conversations
            <br />
            with SEPTA AI.
          </h1>
          <p>
            Build agents that handle inquiries, drive conversions, and deliver
            end-to-end support from the moment a customer reaches out.
          </p>
          <Link className="btn" href="/contact">
            Request a demo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="wrap feature-nav">
        <a href="#process">How it works ↓</a>
        <a href="#features">Explore features ↓</a>
        <a href="#solutions">Find your industry ↓</a>
      </div>
      <div id="process">
        <section className="light">
          <div className="wrap">
            <div className="eyebrow">Simple from the start</div>
            <h2>
              From your knowledge.
              <br />
              To your customer’s next step.
            </h2>
            <div className="stack">
              <div className="step">
                <span>01</span>
                <div>
                  <h3>Define your objectives</h3>
                  <p>
                    Decide which inquiries, support tasks, lead qualification
                    steps, or customer journeys your agent should handle.
                  </p>
                </div>
              </div>
              <div className="step">
                <span>02</span>
                <div>
                  <h3>Upload your data</h3>
                  <p>
                    Provide FAQs, product details, documents, or guides to
                    ground your agent in your business.
                  </p>
                </div>
              </div>
              <div className="step">
                <span>03</span>
                <div>
                  <h3>Deploy across channels</h3>
                  <p>
                    Connect WhatsApp, Facebook, Instagram, or your website
                    through a unified dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div id="features">
        <section>
          <div className="wrap">
            <div className="eyebrow">Features</div>
            <h2>
              Powerful conversations.
              <br />
              Connected workflows.
            </h2>
            <div className="grid">
              <article className="card">
                <small>01</small>
                <h3>No-Code Chatbot Builder</h3>
                <p>
                  Create, customize, and launch your chatbot with a visual
                  builder. Add questions, automate replies, and publish flows
                  across your channels.
                </p>
                <Link href="/no-code-builder">
                  Explore No-Code Chatbot Builder ↗
                </Link>
              </article>
              <article className="card">
                <small>02</small>
                <h3>Smart AI Engine</h3>
                <p>
                  Upload FAQs or service information to help Septa AI respond
                  with the context and tone of your business.
                </p>
                <Link href="/smart-ai-engine">Explore Smart AI Engine ↗</Link>
              </article>
              <article className="card">
                <small>03</small>
                <h3>Natural Language Processing</h3>
                <p>
                  Help customers communicate naturally, including casual
                  phrases, slang, and typos.
                </p>
                <Link href="/language-intelligence">
                  Explore Natural Language Processing ↗
                </Link>
              </article>
              <article className="card">
                <small>04</small>
                <h3>Live Chat &amp; Human Handover</h3>
                <p>
                  Route complex conversations to your team with the history and
                  context they need to pick up where automation leaves off.
                </p>
                <Link href="/human-handover">
                  Explore Live Chat &amp; Human Handover ↗
                </Link>
              </article>
              <article className="card">
                <small>05</small>
                <h3>Seamless Integrations</h3>
                <p>
                  Link Septa with your CRM, email tools, and support systems so
                  data flows and teams work in one connected environment.
                </p>
                <Link href="/integrations">
                  Explore Seamless Integrations ↗
                </Link>
              </article>
            </div>
          </div>
        </section>
      </div>
      <div id="solutions">
        <section>
          <div className="wrap">
            <div className="eyebrow">Solutions</div>
            <h2>A conversation for every industry.</h2>
            <div className="grid">
              <article className="card">
                <small>01</small>
                <h3>E-Commerce</h3>
                <p>
                  Connect your store to enable product syncing, automated
                  messages, and personalized customer interactions.
                </p>
                <Link href="/ai-e-commerce">Explore E-Commerce ↗</Link>
              </article>
              <article className="card">
                <small>02</small>
                <h3>Transportation Services</h3>
                <p>
                  Connect logistics systems to automate dispatch updates,
                  delivery tracking, and route visibility.
                </p>
                <Link href="/ai-transportation">
                  Explore Transportation Services ↗
                </Link>
              </article>
              <article className="card">
                <small>03</small>
                <h3>Digital Learning</h3>
                <p>
                  Connect admissions portals to guide prospects, answer
                  questions, and collect application information.
                </p>
                <Link href="/ai-digital-learning">
                  Explore Digital Learning ↗
                </Link>
              </article>
              <article className="card">
                <small>04</small>
                <h3>Tourism</h3>
                <p>
                  Connect reservation systems to support availability enquiries,
                  travel recommendations, and booking journeys.
                </p>
                <Link href="/ai-tourism">Explore Tourism ↗</Link>
              </article>
              <article className="card">
                <small>05</small>
                <h3>Medical Services</h3>
                <p>
                  Support patient engagement and administrative workflows
                  through appointment enquiries, follow-ups, and human handover.
                </p>
                <Link href="/ai-medical-services">
                  Explore Medical Services ↗
                </Link>
              </article>
              <article className="card">
                <small>06</small>
                <h3>Financial Services</h3>
                <p>
                  Support customer enquiries, application journeys, and document
                  workflows across banking and fintech channels.
                </p>
                <Link href="/ai-financial-services">
                  Explore Financial Services ↗
                </Link>
              </article>
              <article className="card">
                <small>07</small>
                <h3>Government</h3>
                <p>
                  Connect public service information and workflows to help
                  citizens find answers and take the next step.
                </p>
                <Link href="/ai-government">Explore Government ↗</Link>
              </article>
              <article className="card">
                <small>08</small>
                <h3>Real Estate</h3>
                <p>
                  Qualify prospects, answer property questions, and guide
                  customers through discovery and viewing enquiries.
                </p>
                <Link href="/ai-real-estate">Explore Real Estate ↗</Link>
              </article>
            </div>
          </div>
        </section>
      </div>
      <div className="wrap">
        <div className="banner">
          <div className="eyebrow">From possibility to progress</div>
          <h2>Ready to automate your customer conversations?</h2>
          <p>
            Let SEPTA AI automate the tasks that slow your teams down and
            maintain consistent customer engagement.
          </p>
          <Link className="btn" href="/contact">
            Let’s build together <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </>
  );
}
