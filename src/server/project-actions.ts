"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { classroomBlock, cleanText, cleanWord, validWord } from "@/lib/validators";
import { requireDesk, requirePermission } from "@/server/session";

function refreshProjects() {
  for (const path of ["/", "/catalog", "/the-rule", "/projects", "/admin/projects", "/pick"]) {
    revalidatePath(path);
  }
}

export async function saveProject(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("projects.write");
  const id = String(formData.get("id") || "");
  const word = cleanWord(formData.get("word"));
  const title = cleanText(formData.get("title"), 160);
  const materials = cleanText(formData.get("materials"), 240);
  const caution = cleanText(formData.get("caution"), 240);
  const active = formData.get("active") === "on";

  if (!validWord(word)) return { error: "Use a topic word of letters, numbers, spaces, or hyphens." };
  if (title.length < 12) return { error: "Store the full project title. Twelve characters is the minimum." };
  if (materials.length < 8) return { error: "List the classroom materials." };
  if (caution.length < 12) return { error: "Add a short classroom caution." };

  const blocked = classroomBlock([word, title, materials, caution]);
  if (blocked) {
    return { error: `“${blocked}” does not belong on this desk. Store a safe classroom build.` };
  }

  const existing = id ? await prisma.topicProject.findUnique({ where: { id } }) : null;
  if (id && !existing) return { error: "That project is no longer on file." };

  const clash = await prisma.topicProject.findFirst({
    where: { word, ...(id ? { NOT: { id } } : {}) },
  });
  if (clash) return { error: "That topic word already has a stored title." };

  if (existing) {
    await prisma.topicProject.update({
      where: { id },
      data: { word, title, materials, caution, active },
    });
    await writeAudit(actor.id, "project.update", "TopicProject", id, `Stored ${word}: ${title}`);
    refreshProjects();
    redirect(`/admin/projects/${id}?saved=1`);
  }

  const created = await prisma.topicProject.create({
    data: { word, title, materials, caution, active },
  });
  await writeAudit(actor.id, "project.create", "TopicProject", created.id, `Stored ${word}: ${title}`);
  refreshProjects();
  redirect(`/admin/projects/${created.id}?saved=1`);
}

export async function deleteProject(formData: FormData) {
  const actor = await requireDesk();
  if (actor.role !== "ADMIN" || !isAdmin(actor)) redirect("/forbidden");
  const id = String(formData.get("id") || "");
  if (formData.get("confirm") !== "on") redirect(`/admin/projects/${id}?error=confirm`);
  const project = await prisma.topicProject.findUnique({ where: { id }, include: { _count: { select: { picks: true } } } });
  if (!project) redirect("/admin/projects");
  if (project._count.picks > 0) redirect(`/admin/projects/${id}?error=in-use`);
  await prisma.topicProject.delete({ where: { id } });
  await writeAudit(actor.id, "project.delete", "TopicProject", id, `Deleted ${project.word}.`);
  refreshProjects();
  redirect("/admin/projects?saved=1");
}
