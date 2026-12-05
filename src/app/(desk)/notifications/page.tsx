import type { Metadata } from "next";
import { Empty, PageIntro } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { markAllRead, markNotification } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Notices", description: "In-app notices when a title is filed." };

export default async function NoticesPage() {
  const user = await requireUser();
  const rows = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 40 });
  return (
    <div className="stack">
      <PageIntro kicker="Notices" title="Filed titles, in the app." lede="These stay on the desk. Topic Pick does not email them." />
      {rows.some((row) => !row.read) ? (
        <form action={markAllRead}><button className="btn" type="submit">Mark all read</button></form>
      ) : null}
      {rows.length === 0 ? <Empty>No notices yet. A notice appears when TOPIC_PICK files a new title and your preference is on.</Empty> : null}
      {rows.map((row) => (
        <article className="card" key={row.id}>
          <p className="kicker">{dayLabel(row.createdAt)}{row.read ? "" : " · unread"}</p>
          <h2>{row.title}</h2>
          <p>{row.body}</p>
          {row.read ? null : (
            <form action={markNotification}>
              <input type="hidden" name="id" value={row.id} />
              <button className="btn btn-small" type="submit">Mark read</button>
            </form>
          )}
        </article>
      ))}
    </div>
  );
}
