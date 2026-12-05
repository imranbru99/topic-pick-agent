import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Boundaries",
  description: "What Topic Pick leaves out: no Redis, email, checkout, upload, live model, or hazardous chemistry.",
};

export default function BoundariesPage() {
  return (
    <article className="prose stack">
      <PageIntro kicker="Boundaries" title="What this desk will not do." lede="The product is a catalog and a filing job. The edges are deliberate." />
      <ul>
        <li>No Redis and no separate queue service. Jobs are rows in SQLite.</li>
        <li>No email delivery. Notices and contact messages stay in the app.</li>
        <li>No checkout and no card form.</li>
        <li>No file upload. Media rows point at marks that already live on the site.</li>
        <li>No live model and no title generator.</li>
        <li>No hazardous chemistry projects. The form rejects those terms.</li>
      </ul>
      <p>The admin button and <code>npm run jobs</code> run the same TOPIC_PICK handler.</p>
    </article>
  );
}
