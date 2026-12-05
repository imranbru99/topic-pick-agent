import type { Metadata } from "next";
import { PageIntro, PickTable } from "@/components/bits";
import { can } from "@/lib/permissions";
import { loadPicks } from "@/lib/queries";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Filed", description: "Picks that already have a stored title filed." };

export default async function FiledPage() {
  const user = await requireUser();
  const all = can(user, "picks.read.all");
  const rows = await loadPicks({ ...(all ? {} : { userId: user.id }), filedTitle: { not: "" } });
  return (
    <div className="stack">
      <PageIntro kicker="Filed" title="Titles already copied." lede="These picks hold the stored title for their topic word. Nothing here was generated." />
      <PickTable rows={rows} base="/picks" />
    </div>
  );
}
