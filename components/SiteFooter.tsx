import Link from "next/link";

const social = [
  {
    href: "https://www.linkedin.com/company/septasoftware/",
    label: "LinkedIn",
  },
  { href: "https://www.instagram.com/septasoftware/", label: "Instagram" },
  { href: "https://x.com/septasoftware", label: "X" },
];

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-inner">
          <Link href="/" className="logo">
            <img
              className="brand-logo"
              src="/assets/septa-logo.svg"
              alt="Septa"
              width="145"
              height="48"
            />
          </Link>
          <div className="footer-links">
            <Link href="/faq">FAQ</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <p>Intelligent technology. Meaningful partnerships.</p>
        <div className="footer-links">
          {social.map(({ href, label }) => (
            <a key={href} href={href} target="_blank" rel="noopener">
              {label} ↗
            </a>
          ))}
        </div>
        <p className="footer-note">
          © 2026 Septa Software Engineering Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
