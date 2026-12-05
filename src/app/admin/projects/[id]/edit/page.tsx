import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { ProjectForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("projects.write");
  const { id } = await params;
  const project = await prisma.topicProject.findUnique({ where: { id } });
  if (!project) notFound();
  return (
    <div className="stack">
      <PageIntro kicker="Edit" title={project.word} lede="Change the stored title if the class build changed. The next TOPIC_PICK run copies the new sentence." />
      <ProjectForm project={project} />
    </div>
  );
}
