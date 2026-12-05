import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiledTitle, PageIntro, SavedBanner } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { oneParam } from "@/lib/validators";
import { deletePick, updatePickNote } from "@/server/pick-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Pick", description: "One topic pick and its filed title." };

export default async function PickDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const pick = await prisma.pick.findUnique({ where: { id }, include: { project: true, user: true } });
  if (!pick) notFound();
  if (pick.userId !== user.id && !can(user, "picks.read.all")) notFound();
  const canEdit = (pick.userId === user.id && can(user, "picks.write.own")) || can(user, "picks.write.all");
  return (
    <div className="stack">
      <PageIntro
        kicker={dayLabel(pick.pickedOn)}
        title={pick.word}
        lede={`${pick.user.name} picked this topic. The stored catalog title is the sentence TOPIC_PICK is allowed to file.`}
      />
      <SavedBanner saved={oneParam(query, "saved")} error={oneParam(query, "error")} />
      <div className="cards">
        <article className="card">
          <h2>Stored title</h2>
          <p>{pick.project.title}</p>
          <p className="muted">{pick.project.materials}</p>
          <p>{pick.project.caution}</p>
        </article>
        <article className="card">
          <h2>Filed title</h2>
          <p><FiledTitle title={pick.filedTitle} /></p>
          <p>{pick.filingLine || "TOPIC_PICK has not copied a title onto this pick yet."}</p>
          {pick.filedTitle && pick.filedTitle === pick.project.title ? <p>The filed title matches the title stored for this word.</p> : null}
        </article>
      </div>
      {pick.note ? <p className="card">{pick.note}</p> : null}
      {canEdit ? (
        <form action={updatePickNote} className="form-grid card">
          <input type="hidden" name="id" value={pick.id} />
          <label>Note<textarea name="note" defaultValue={pick.note} maxLength={500} /></label>
          <button className="btn" type="submit">Save note</button>
        </form>
      ) : null}
      {canEdit ? (
        <form action={deletePick} className="card">
          <input type="hidden" name="id" value={pick.id} />
          <label className="check"><input type="checkbox" name="confirm" /> Confirm removal of this pick</label>
          <button className="btn" type="submit">Remove pick</button>
        </form>
      ) : null}
      <p><Link href="/picks">Back to picks</Link></p>
    </div>
  );
}
