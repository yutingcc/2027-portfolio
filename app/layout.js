import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: { default: "Cao Yuting — Visual Portfolio", template: "%s — Cao Yuting" },
  description: "A visual portfolio of concept studies in art direction, objects, and image-making.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">
        <a href="#main" className="skip-link">Skip to content</a>
        <header className="site-header">
          <Link href="/" className="wordmark">Cao Yuting<span>.</span></Link>
          <nav aria-label="Main navigation">
            <Link href="/#work">Work</Link>
            <Link href="/#about">About</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <Link href="/" className="wordmark">Cao Yuting<span>.</span></Link>
          <span>Visual portfolio</span>
          <a href="#top">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
