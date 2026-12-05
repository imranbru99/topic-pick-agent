import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Messages" title="Contact form inbox." lede="These were saved on this install. Nothing was emailed." />
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Day</th><th>From</th><th>Subject</th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{dayLabel(row.createdAt)}</td>
                <td>{row.name}</td>
                <td><Link href={`/admin/contacts/${row.id}`}>{row.subject}</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
