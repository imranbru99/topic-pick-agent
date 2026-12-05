import type { Metadata } from "next";
import { PageIntro, ProjectTable } from "@/components/bits";
import { loadProjects } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Catalog",
  description: "Topic words and the project titles stored beside them on this Topic Pick install.",
};

export default async function CatalogPage() {
  const rows = await loadProjects();
  return (
    <div className="stack">
      <PageIntro
        kicker="Stored titles"
        title="The catalog is the source of every filing."
        lede="Each row is a topic word and the project title an admin or staff member typed. TOPIC_PICK copies from this list."
      />
      <ProjectTable rows={rows.filter((row) => row.active)} />
    </div>
  );
}
