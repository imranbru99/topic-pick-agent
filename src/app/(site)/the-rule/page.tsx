import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { fileStoredTitle, MAGNET_CLIP_TITLE, PAPER_BRIDGE_TITLE } from "@/lib/rule";

export const metadata: Metadata = {
  title: "The rule",
  description: "TOPIC_PICK files the title stored for the picked word. A bridges pick files the paper-bridge title only.",
};

export default async function RulePage() {
  const catalog = await prisma.topicProject.findMany({
    where: { active: true },
    select: { word: true, title: true },
    orderBy: { word: "asc" },
  });
  let filed = "";
  let problem = "";
  try {
    filed = fileStoredTitle("bridges", catalog);
  } catch (error) {
    problem = error instanceof Error ? error.message : "The bridges word is not on file.";
  }
  const isPaper = filed === PAPER_BRIDGE_TITLE;
  const isMagnet = filed === MAGNET_CLIP_TITLE;
  const exclusive = isPaper && !isMagnet;

  return (
    <article className="prose stack">
      <PageIntro
        kicker="TOPIC_PICK"
        title="The bridges pick files one title."
        lede="The rule reads the catalog and returns the title stored on the matching word. It does not compose a sentence."
      />
      <div className="card">
        <p>Seed title for bridges: {PAPER_BRIDGE_TITLE}</p>
        <p>Seed title for magnets: {MAGNET_CLIP_TITLE}</p>
        {problem ? <p className="flash flash-bad" role="alert">{problem}</p> : <p>Live filing for bridges: {filed}</p>}
        {filed && exclusive ? <p>That string is the paper-bridge title only. It is not the magnet title.</p> : null}
        {filed && !exclusive ? <p>The live bridges title has been edited since the seed. TOPIC_PICK still files only the title now stored for bridges.</p> : null}
      </div>
      <h2>What the job refuses</h2>
      <ul>
        <li>A word with no active row.</li>
        <li>A word with two active rows. The job will not guess.</li>
        <li>A title that is also stored on a different word.</li>
        <li>A run while pickEnabled is off. The previous filed title stays put.</li>
      </ul>
      <h2>What a learner sees</h2>
      <p>Before the job, the pick says Waiting for TOPIC_PICK. After the job, one yellow cell sits beside the stored title. The filing line names the word and says the title was copied.</p>
    </article>
  );
}
