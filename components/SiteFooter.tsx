import Link from "next/link";

const pages = [
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  { href: "/privacy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
];

const social = [
  { href: "https://www.linkedin.com/company/septasoftware/", label: "LinkedIn" },
  { href: "https://www.instagram.com/septasoftware/", label: "Instagram" },
  { href: "https://x.com/septasoftware", label: "X" },
];

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-inner">
          <div className="footer-brand">
            <Link href="/" className="logo" aria-label="Septa home">
              <img className="brand-logo" src="/assets/septa-logo.svg" alt="Septa" width="145" height="48" />
            </Link>
            <p className="footer-tagline">
              Intelligent technology. <em>Meaningful partnerships.</em>
            </p>
          </div>
          <div className="footer-cols">
            <div>
              <h2 className="footer-title">Explore</h2>
              <div className="footer-links">
                {pages.map(({ href, label }) => (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h2 className="footer-title">Follow</h2>
              <div className="footer-links">
                {social.map(({ href, label }) => (
                  <a key={href} href={href} target="_blank" rel="noopener">
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="footer-note">© 2026 Septa Software Engineering Limited. All rights reserved.</p>
      </div>
    </footer>
  );
}
