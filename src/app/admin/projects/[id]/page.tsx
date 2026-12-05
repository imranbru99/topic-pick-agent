import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro, PickTable, SavedBanner } from "@/components/bits";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { toPickRow } from "@/lib/queries";
import { oneParam } from "@/lib/validators";
import { deleteProject } from "@/server/project-actions";
import { requirePermission } from "@/server/session";

export default async function AdminProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("projects.read");
  const { id } = await params;
  const query = await searchParams;
  const project = await prisma.topicProject.findUnique({
    where: { id },
    include: { picks: { include: { user: true }, orderBy: { pickedOn: "desc" } } },
  });
  if (!project) notFound();
  return (
    <div className="stack">
      <PageIntro kicker={project.active ? "Active" : "Paused"} title={project.word} lede={project.title} />
      <SavedBanner saved={oneParam(query, "saved")} error={oneParam(query, "error")} />
      <div className="card">
        <p><strong>Materials.</strong> {project.materials}</p>
        <p><strong>Caution.</strong> {project.caution}</p>
      </div>
      <div className="actions">
        <Link className="btn btn-ink" href={`/admin/projects/${project.id}/edit`}>Edit stored title</Link>
      </div>
      <h2>Picks of this word</h2>
      <PickTable rows={project.picks.map(toPickRow)} base="/admin/picks" />
      {isAdmin(actor) ? (
        <form action={deleteProject} className="card">
          <input type="hidden" name="id" value={project.id} />
          <p>Admins can delete a project only when no pick points at it.</p>
          <label className="check"><input type="checkbox" name="confirm" /> Confirm delete</label>
          <button className="btn" type="submit">Delete project</button>
        </form>
      ) : <p>Staff can edit this title. Staff cannot delete the project.</p>}
    </div>
  );
}
