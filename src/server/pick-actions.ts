"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { enqueueTopicPick } from "@/lib/jobs";
import { can } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { cleanText, parsePickedOn } from "@/lib/validators";
import { requirePermission, requireUser } from "@/server/session";

function refreshPicks() {
  for (const path of ["/dashboard", "/picks", "/filed", "/waiting", "/calendar", "/admin", "/admin/picks", "/admin/charts", "/admin/jobs"]) {
    revalidatePath(path);
  }
}

export async function savePick(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!can(actor, "picks.write.own") && !can(actor, "picks.write.all")) {
    redirect("/forbidden");
  }
  const projectId = String(formData.get("projectId") || "");
  const note = cleanText(formData.get("note"), 500);
  const pickedOn = parsePickedOn(formData.get("pickedOn"));
  if (!pickedOn) return { error: "Choose the day of the pick." };

  const project = await prisma.topicProject.findUnique({ where: { id: projectId } });
  if (!project || !project.active) return { error: "Choose an active topic from the catalog." };

  const ownerId = can(actor, "picks.write.all") ? String(formData.get("userId") || actor.id) : actor.id;
  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!owner || !owner.active) return { error: "Choose an active learner." };

  const pick = await prisma.pick.create({
    data: {
      userId: owner.id,
      projectId: project.id,
      word: project.word,
      note,
      pickedOn,
    },
  });
  await enqueueTopicPick(pick.id, actor.id);
  await writeAudit(actor.id, "pick.create", "Pick", pick.id, `${owner.email} picked ${project.word}. TOPIC_PICK is queued.`);
  refreshPicks();
  redirect(`/picks/${pick.id}?saved=1`);
}

export async function updatePickNote(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const note = cleanText(formData.get("note"), 500);
  const pick = await prisma.pick.findUnique({ where: { id } });
  if (!pick) redirect("/picks");
  const owns = pick.userId === actor.id && can(actor, "picks.write.own");
  const desk = can(actor, "picks.write.all");
  if (!owns && !desk) redirect("/forbidden");
  await prisma.pick.update({ where: { id }, data: { note } });
  await writeAudit(actor.id, "pick.note", "Pick", id, "Updated the pick note.");
  refreshPicks();
  revalidatePath(`/picks/${id}`);
  redirect(`/picks/${id}?saved=1`);
}

export async function deletePick(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  if (formData.get("confirm") !== "on") redirect(`/picks/${id}?error=confirm`);
  const pick = await prisma.pick.findUnique({ where: { id } });
  if (!pick) redirect("/picks");
  const owns = pick.userId === actor.id && can(actor, "picks.write.own");
  const desk = can(actor, "picks.write.all");
  if (!owns && !desk) redirect("/forbidden");
  await prisma.pick.delete({ where: { id } });
  await writeAudit(actor.id, "pick.delete", "Pick", id, `Removed the ${pick.word} pick.`);
  refreshPicks();
  redirect("/picks?saved=1");
}

export async function enqueuePick(formData: FormData) {
  const actor = await requirePermission("jobs.process");
  const id = String(formData.get("id") || "");
  const pick = await prisma.pick.findUnique({ where: { id } });
  if (!pick) redirect("/admin/picks");
  await enqueueTopicPick(pick.id, actor.id);
  await writeAudit(actor.id, "pick.enqueue", "Pick", id, `Queued TOPIC_PICK for ${pick.word}.`);
  refreshPicks();
  redirect(`/admin/picks/${id}?saved=1`);
}
