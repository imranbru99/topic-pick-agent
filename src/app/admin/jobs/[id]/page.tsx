import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <article className="stack">
      <PageIntro kicker={job.status} title={job.type} lede={job.createdBy?.email || "Queued without an account."} />
      <div className="card">
        <p><strong>Attempts.</strong> {job.attempts}</p>
        <p><strong>Payload.</strong> {job.payload}</p>
        {job.result ? <p><strong>Result.</strong> {job.result}</p> : null}
        {job.lastError ? <p className="flash flash-bad">{job.lastError}</p> : null}
      </div>
    </article>
  );
}
