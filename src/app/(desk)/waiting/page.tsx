import type { Metadata } from "next";
import { PageIntro, PickTable } from "@/components/bits";
import { can } from "@/lib/permissions";
import { loadPicks } from "@/lib/queries";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Waiting", description: "Picks that still need TOPIC_PICK." };

export default async function WaitingPage() {
  const user = await requireUser();
  const all = can(user, "picks.read.all");
  const rows = await loadPicks({ ...(all ? {} : { userId: user.id }), filedTitle: "" });
  return (
    <div className="stack">
      <PageIntro kicker="Waiting" title="Queued for TOPIC_PICK." lede="The word is chosen. The title stays blank until a due job copies it from the catalog." />
      <PickTable rows={rows} base="/picks" />
    </div>
  );
}
