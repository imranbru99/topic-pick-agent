import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "How it works",
  description: "Store a topic word and a project title, let a learner pick the word, then let TOPIC_PICK file the stored title.",
};

export default function HowPage() {
  return (
    <article className="prose stack">
      <PageIntro
        kicker="Three moves"
        title="Store, pick, file."
        lede="The job name is TOPIC_PICK. It copies one stored title. The pickEnabled flag can pause that copy."
      />
      <h2>Store</h2>
      <p>An admin or a staff account opens Projects and writes a topic word plus the project title. Materials and a classroom caution are required so the shelf stays a build list. The word is stored in lower case and must be unique.</p>
      <h2>Pick</h2>
      <p>A learner opens Pick a topic, chooses a word, and adds an optional note. The desk queues a TOPIC_PICK job. The filed title stays empty until that job runs.</p>
      <h2>File</h2>
      <p>An admin presses Run due jobs, or the machine runs <code>npm run jobs</code>. The job loads the active catalog, finds the one row with that word, and writes that title onto the pick. If pickEnabled is off, the job writes an audit line and leaves the filed title unchanged.</p>
      <p><Link href="/the-rule">The rule page</Link> shows the bridges example with the live catalog.</p>
    </article>
  );
}
