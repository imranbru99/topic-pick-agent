import { PageIntro } from "@/components/bits";
import { requirePermission } from "@/server/session";

export default async function AdminExportPage() {
  await requirePermission("export.picks");
  return (
    <div className="stack">
      <PageIntro kicker="Export" title="CSV for the whole install." lede="Open the files in a spreadsheet. The filed title column is the stored sentence, copied by TOPIC_PICK." />
      <div className="actions">
        <a className="btn btn-ink" href="/api/picks/export?scope=all">Every pick</a>
        <a className="btn" href="/api/projects/export">Catalog</a>
      </div>
    </div>
  );
}
