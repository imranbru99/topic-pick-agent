import { PageIntro } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const rows = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { user: true },
  });
  return (
    <div className="stack">
      <PageIntro kicker="Notices" title="Notices across accounts." lede="A row appears when TOPIC_PICK files a title and that learner wants a notice." />
      {rows.map((row) => (
        <article className="card" key={row.id}>
          <p className="kicker">{dayLabel(row.createdAt)} · {row.user.email}{row.read ? "" : " · unread"}</p>
          <h2>{row.title}</h2>
          <p>{row.body}</p>
        </article>
      ))}
    </div>
  );
}
