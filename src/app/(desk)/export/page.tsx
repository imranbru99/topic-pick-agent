import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Export", description: "Download Topic Pick rows as CSV." };

export default async function ExportPage() {
  const user = await requireUser();
  return (
    <div className="stack">
      <PageIntro kicker="CSV" title="Download the rows you can see." lede="The file is UTF-8 CSV. Learners receive their own picks. Desk roles can take the full lists." />
      <div className="actions">
        <a className="btn btn-ink" href="/api/picks/export">Download my picks</a>
        {can(user, "export.picks") ? <a className="btn" href="/api/picks/export?scope=all">Download every pick</a> : null}
        {can(user, "projects.read") ? <a className="btn" href="/api/projects/export">Download the catalog</a> : null}
      </div>
    </div>
  );
}
