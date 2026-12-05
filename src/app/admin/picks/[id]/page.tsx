import Link from "next/link";
import { notFound } from "next/navigation";
import { FiledTitle, PageIntro, SavedBanner } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { oneParam } from "@/lib/validators";
import { enqueuePick } from "@/server/pick-actions";
import { requirePermission } from "@/server/session";

export default async function AdminPickPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("picks.read.all");
  const { id } = await params;
  const query = await searchParams;
  const pick = await prisma.pick.findUnique({ where: { id }, include: { user: true, project: true } });
  if (!pick) notFound();
  return (
    <div className="stack">
      <PageIntro kicker={pick.user.email} title={pick.word} lede={`${dayLabel(pick.pickedOn)} · stored title: ${pick.project.title}`} />
      <SavedBanner saved={oneParam(query, "saved")} error={oneParam(query, "error")} />
      <div className="card">
        <p><FiledTitle title={pick.filedTitle} /></p>
        <p>{pick.filingLine || "Still waiting for TOPIC_PICK."}</p>
        {pick.note ? <p>{pick.note}</p> : null}
      </div>
      <form action={enqueuePick}>
        <input type="hidden" name="id" value={pick.id} />
        <button className="btn btn-ink" type="submit">Queue TOPIC_PICK</button>
      </form>
      <p><Link href={`/picks/${pick.id}`}>Open on the desk</Link></p>
    </div>
  );
}
