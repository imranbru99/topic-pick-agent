import Link from "next/link";
import { PageIntro, StatGrid } from "@/components/bits";
import { prisma } from "@/lib/db";
import { pickEnabled } from "@/lib/settings";
import { runDueJobs } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export default async function AdminHome() {
  await requireDesk();
  const [projects, picks, filed, waiting, users, pending, messages, enabled] = await Promise.all([
    prisma.topicProject.count(),
    prisma.pick.count(),
    prisma.pick.count({ where: { filedTitle: { not: "" } } }),
    prisma.pick.count({ where: { filedTitle: "" } }),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count(),
    pickEnabled(),
  ]);
  return (
    <div className="stack">
      <PageIntro
        kicker="Admin"
        title="The shelf and the queue."
        lede={enabled ? "pickEnabled is on. Run due jobs to file waiting picks." : "pickEnabled is off. Due jobs will skip."}
      />
      <StatGrid
        items={[
          { label: "Projects", value: projects, href: "/admin/projects" },
          { label: "Picks", value: picks, href: "/admin/picks" },
          { label: "Filed", value: filed, href: "/admin/picks?filed=yes" },
          { label: "Waiting", value: waiting, href: "/admin/picks?filed=no" },
          { label: "Jobs waiting", value: pending, href: "/admin/jobs" },
          { label: "Accounts", value: users, href: "/admin/users" },
          { label: "Messages", value: messages, href: "/admin/contacts" },
        ]}
      />
      <form action={runDueJobs}>
        <button className="btn btn-ink" type="submit">Run due jobs</button>
      </form>
      <p><Link href="/admin/projects/new">Store a new topic</Link></p>
    </div>
  );
}
