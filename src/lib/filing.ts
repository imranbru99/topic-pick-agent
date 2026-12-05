import { writeAudit } from "@/lib/audit";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { describeFiling, fileStoredTitle } from "@/lib/rule";
import { pickEnabled } from "@/lib/settings";

export const JOB_TYPE = "TOPIC_PICK";

export function parsePickPayload(payload: string) {
  let parsed: { pickId?: string };
  try {
    parsed = JSON.parse(payload) as { pickId?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.pickId || typeof parsed.pickId !== "string") {
    throw new Error("Job payload is missing pickId.");
  }
  return { pickId: parsed.pickId };
}

export async function applyTopicPick(pickId: string, actorId: string | null) {
  const pick = await prisma.pick.findUnique({
    where: { id: pickId },
    include: { user: true },
  });
  if (!pick) throw new Error("That pick is no longer on the desk.");

  const when = isoDate(pick.pickedOn);
  if (!(await pickEnabled())) {
    const detail = `Skipped ${when} “${pick.word}” for ${pick.user.email} because pickEnabled is off. The filed title was left unchanged.`;
    await writeAudit(actorId, "pick.skip", "Pick", pickId, detail);
    return detail;
  }

  const catalog = await prisma.topicProject.findMany({
    where: { active: true },
    select: { word: true, title: true },
  });
  const title = fileStoredTitle(pick.word, catalog);
  const line = describeFiling(pick.word, title);
  const previous = pick.filedTitle;

  await prisma.pick.update({
    where: { id: pickId },
    data: { filedTitle: title, filingLine: line },
  });

  const detail = `TOPIC_PICK for ${pick.user.email} on ${when}. ${pick.word}. ${line}`;
  await writeAudit(actorId, "pick.file", "Pick", pickId, detail);

  if (title !== previous && pick.user.notifyOnFiling && pick.user.active) {
    await prisma.notification.create({
      data: {
        userId: pick.userId,
        title: "Stored title filed",
        body: `${when} · ${pick.word} · ${title}`,
      },
    });
  }

  return detail;
}
