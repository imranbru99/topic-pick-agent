import Image from "next/image";
import { PageIntro, SavedBanner } from "@/components/bits";
import { prisma } from "@/lib/db";
import { oneParam } from "@/lib/validators";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function MediaPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePermission("content.write");
  const params = await searchParams;
  const rows = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Media" title="Marks already on the site." lede="This register stores a path. It does not upload a file." />
      <SavedBanner saved={oneParam(params, "saved")} error={oneParam(params, "error")} />
      <div className="cards">
        {rows.map((row) => (
          <article className="card" key={row.id}>
            <Image src={row.path} alt={row.name} width={64} height={64} />
            <h2>{row.name}</h2>
            <p>{row.path}</p>
            <p>{row.note}</p>
            <form action={deleteMedia}>
              <input type="hidden" name="id" value={row.id} />
              <button className="btn btn-small" type="submit">Remove row</button>
            </form>
          </article>
        ))}
      </div>
      <form action={saveMedia} className="card form-grid">
        <label>Name<input name="name" required /></label>
        <label>Path<input name="path" required placeholder="/marks/yellow-cell.svg" /></label>
        <label>Mime<input name="mime" defaultValue="image/svg+xml" /></label>
        <label>Note<input name="note" /></label>
        <button className="btn btn-ink" type="submit">Add a path</button>
      </form>
    </div>
  );
}
