import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

// Shared <html>/<body> markup for both root layouts.
export default function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
