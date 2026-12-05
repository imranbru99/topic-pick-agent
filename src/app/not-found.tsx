import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap page">
      <p className="kicker">Missing cell</p>
      <h1>That page is not on the grid.</h1>
      <p>The address does not match a public page, a desk view, or an admin screen.</p>
      <div className="actions">
        <Link className="btn btn-ink" href="/">Home</Link>
        <Link className="btn" href="/catalog">Catalog</Link>
        <Link className="btn" href="/contact">Contact</Link>
      </div>
    </main>
  );
}
