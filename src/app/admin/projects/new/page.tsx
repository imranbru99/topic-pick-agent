import { PageIntro } from "@/components/bits";
import { ProjectForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export default async function AdminNewProjectPage() {
  await requirePermission("projects.write");
  return (
    <div className="stack">
      <PageIntro kicker="New project" title="Store the title exactly." lede="The sentence you type is the sentence TOPIC_PICK will file for this word." />
      <ProjectForm />
    </div>
  );
}
