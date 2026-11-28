import "./globals.css";

export const metadata = {
  title: "Cao Yuting — Graphic Design Portfolio",
  description: "Cao Yuting’s personal design portfolio, with selected visual studies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">
        <a href="#main" className="skip-link">Skip to content</a>
        <header className="site-header frame">
          <a href="/" className="wordmark">Cao Yuting</a>
          <nav aria-label="Page navigation">
            <a href="/#about">About</a>
            <a href="/#work">Studies</a>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer frame">
          <span>Cao Yuting</span>
          <a href="#top">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
