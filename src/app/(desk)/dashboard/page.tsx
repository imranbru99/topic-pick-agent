import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, PickTable, StatGrid } from "@/components/bits";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { deskCounts, loadPicks } from "@/lib/queries";
import { pickEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Dashboard", description: "Your Topic Pick desk." };

export default async function DashboardPage() {
  const user = await requireUser();
  const all = can(user, "picks.read.all");
  const [counts, enabled, recent] = await Promise.all([
    deskCounts(user.id, all),
    pickEnabled(),
    loadPicks(all ? {} : { userId: user.id }).then((rows) => rows.slice(0, 5)),
  ]);
  const unread = await prisma.notification.count({ where: { userId: user.id, read: false } });
  return (
    <div className="stack">
      <PageIntro
        kicker={user.role}
        title={`Hello, ${user.name.split(" ")[0]}.`}
        lede={enabled ? "pickEnabled is on. TOPIC_PICK can file stored titles." : "pickEnabled is off. Due jobs will skip and leave filed titles unchanged."}
      />
      <StatGrid
        items={[
          { label: "Picks", value: counts.picks, href: "/picks" },
          { label: "Filed", value: counts.filed, href: "/filed" },
          { label: "Waiting", value: counts.waiting, href: "/waiting" },
          { label: "Topics", value: counts.projects, href: "/projects" },
          { label: "Notices", value: unread, href: "/notifications" },
        ]}
      />
      <div className="actions">
        <Link className="btn btn-ink" href="/pick">Pick a topic</Link>
        {user.role === "USER" ? null : <Link className="btn" href="/admin/jobs">Admin jobs</Link>}
      </div>
      <h2>Recent picks</h2>
      <PickTable rows={recent} base="/picks" />
    </div>
  );
}
