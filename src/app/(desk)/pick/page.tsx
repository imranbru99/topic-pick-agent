import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { PickForm } from "@/components/forms";
import { isoDate, todayStamp } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Pick a topic", description: "Choose a stored topic word." };

export default async function PickPage() {
  const user = await requireUser();
  if (!can(user, "picks.write.own") && !can(user, "picks.write.all")) {
    return <p>This account cannot make a pick.</p>;
  }
  const projects = await prisma.topicProject.findMany({
    where: { active: true },
    orderBy: { word: "asc" },
    select: { id: true, word: true, title: true },
  });
  const learners = can(user, "picks.write.all")
    ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true } })
    : null;
  return (
    <div className="split">
      <div className="stack">
        <PageIntro
          kicker="New pick"
          title="Choose a topic word."
          lede="The pick queues TOPIC_PICK. The job files the title stored for that word. It does not write a new title."
        />
        <PickForm projects={projects} learners={learners} today={isoDate(todayStamp())} />
      </div>
      <aside className="card">
        <h2>Waiting is normal</h2>
        <p>Until an admin runs due jobs, or the machine runs npm run jobs, the filed title stays empty. The catalog sentence is already stored.</p>
      </aside>
    </div>
  );
}
