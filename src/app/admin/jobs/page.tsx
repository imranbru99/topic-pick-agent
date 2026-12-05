import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { oneParam } from "@/lib/validators";
import { runDueJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePermission("jobs.read");
  const params = await searchParams;
  const ran = oneParam(params, "ran");
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } });
  return (
    <div className="stack">
      <PageIntro kicker="TOPIC_PICK" title="The filing queue." lede="Run due jobs here, or run npm run jobs on the machine. Both call the same handler." />
      {ran ? <p className="flash flash-ok" role="status">Processed {ran}. Completed {oneParam(params, "ok")}. Failed {oneParam(params, "bad")}.</p> : null}
      <form action={runDueJobs}><button className="btn btn-ink" type="submit">Run due jobs</button></form>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>When</th><th>Type</th><th>Status</th><th>By</th></tr></thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td><Link href={`/admin/jobs/${job.id}`}>{dayLabel(job.createdAt)}</Link></td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.createdBy?.email || "system"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
