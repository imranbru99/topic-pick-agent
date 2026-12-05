"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap page">
      <p className="kicker">Desk interrupted</p>
      <h1>This page could not finish.</h1>
      <p>The stored titles are still on file. Try the page again, or open the server error note.</p>
      <div className="actions">
        <button className="btn btn-ink" type="button" onClick={() => reset()}>Try again</button>
        <Link className="btn" href="/server-error">Server error note</Link>
        <Link className="btn" href="/">Home</Link>
      </div>
    </main>
  );
}
