import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Server error",
  description: "What to do when a Topic Pick page fails before it can finish.",
};

export default function ServerErrorPage() {
  return (
    <div className="stack">
      <PageIntro
        kicker="Server error"
        title="The page stopped before it could finish."
        lede="This note is a normal page. It explains a failure. It is not a thrown error route."
      />
      <div className="card prose">
        <p>Reload the page you wanted. If the catalog was mid-save, open Projects and confirm the topic word is still there. TOPIC_PICK does not invent a replacement title when a job fails. The job row keeps the error text.</p>
        <p>Admins can read the audit log and the job detail. Learners can return to the desk and leave the pick waiting.</p>
      </div>
      <div className="actions">
        <Link className="btn btn-ink" href="/">Home</Link>
        <Link className="btn" href="/contact">Contact</Link>
      </div>
    </div>
  );
}
