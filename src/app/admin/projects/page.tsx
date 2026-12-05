import Link from "next/link";
import { PageIntro, ProjectTable, SavedBanner } from "@/components/bits";
import { loadProjects } from "@/lib/queries";
import { oneParam } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export default async function AdminProjectsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePermission("projects.read");
  const params = await searchParams;
  const rows = await loadProjects();
  return (
    <div className="stack">
      <PageIntro kicker="Projects" title="Topic words and stored titles." lede="Staff may add a project. Deleting a project that has no picks is limited to admins." />
      <SavedBanner saved={oneParam(params, "saved")} />
      <div className="actions"><Link className="btn btn-ink" href="/admin/projects/new">Add a project</Link></div>
      <ProjectTable rows={rows} base="/admin/projects" />
    </div>
  );
}
