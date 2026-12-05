import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, ProjectTable } from "@/components/bits";
import { can } from "@/lib/permissions";
import { loadProjects } from "@/lib/queries";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Catalog", description: "Topic words available to pick." };

export default async function DeskProjectsPage() {
  const user = await requireUser();
  const rows = await loadProjects();
  return (
    <div className="stack">
      <PageIntro kicker="Catalog" title="Topics you can pick." lede="Each word has one stored title. Pick the word. TOPIC_PICK files that title." />
      {can(user, "projects.write") ? (
        <div className="actions"><Link className="btn btn-ink" href="/projects/new">Add a project</Link></div>
      ) : null}
      <ProjectTable rows={rows.filter((row) => row.active || can(user, "projects.write"))} />
    </div>
  );
}
