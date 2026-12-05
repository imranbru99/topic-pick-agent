import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { ProjectForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Add a project", description: "Store a topic word and a project title." };

export default async function NewProjectPage() {
  await requirePermission("projects.write");
  return (
    <div className="stack">
      <PageIntro
        kicker="Staff and admin"
        title="Store a topic word and a title."
        lede="Type the project sentence exactly. TOPIC_PICK will copy it later. Keep the build safe for a classroom."
      />
      <ProjectForm />
    </div>
  );
}
