"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Segoe UI, sans-serif", background: "#eef3ea", color: "#14241c" }}>
        <main id="main" style={{ width: "min(720px, calc(100% - 2rem))", margin: "3rem auto" }}>
          <div style={{ width: 18, height: 18, background: "#f5c400", border: "1px solid #c9a000" }} />
          <h1>Topic Pick hit a root error.</h1>
          <p>Reload the desk. The catalog of stored titles is unchanged.</p>
          <button type="button" onClick={() => reset()} style={{ padding: "0.55rem 0.8rem", font: "inherit" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
