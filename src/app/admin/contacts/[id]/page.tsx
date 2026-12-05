import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const row = await prisma.contactMessage.findUnique({ where: { id } });
  if (!row) notFound();
  return (
    <article className="stack">
      <PageIntro kicker={dayLabel(row.createdAt)} title={row.subject} lede={`${row.name} · ${row.email}`} />
      <div className="card"><p>{row.message}</p></div>
    </article>
  );
}
