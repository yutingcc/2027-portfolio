import Link from "next/link";

export default function NotFound() {
  return (
    <section className="missing section-pad">
      <p className="eyebrow">404</p>
      <h1>Page not found<span>.</span></h1>
      <Link href="/" className="text-link">Back to portfolio</Link>
    </section>
  );
}
