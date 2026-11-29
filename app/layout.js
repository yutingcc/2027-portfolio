import "./globals.css";

export const metadata = {
  title: "Yuting Cao — Graphic Design Portfolio",
  description: "Yuting Cao’s personal design portfolio, with selected projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">
        <a href="#main" className="skip-link">Skip to content</a>
        <main id="main">{children}</main>
        <footer className="site-footer frame">
          <span>Yuting Cao</span>
          <a href="#top">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
