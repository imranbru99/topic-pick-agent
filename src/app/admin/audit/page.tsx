import { PageIntro } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AuditPage() {
  await requirePermission("audit.read");
  const rows = await prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 80, include: { actor: true } });
  return (
    <div className="stack">
      <PageIntro kicker="Audit" title="What the desk recorded." lede="Filings, skips, role edits, and sign-ins land here." />
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Day</th><th>Action</th><th>Actor</th><th>Detail</th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{dayLabel(row.createdAt)}</td>
                <td>{row.action}</td>
                <td>{row.actor?.email || "system"}</td>
                <td>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
