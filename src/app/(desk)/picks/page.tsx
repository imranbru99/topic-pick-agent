import type { Metadata } from "next";
import { FilterForm, PageIntro, PickTable, SavedBanner } from "@/components/bits";
import { can } from "@/lib/permissions";
import { loadPicks, pickWhere } from "@/lib/queries";
import { oneParam, readPickFilters } from "@/lib/validators";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Picks", description: "Topic picks and filed titles." };

export default async function PicksPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser();
  const params = await searchParams;
  const filters = readPickFilters(params);
  const all = can(user, "picks.read.all");
  const rows = await loadPicks(pickWhere(filters, all ? undefined : user.id));
  return (
    <div className="stack">
      <PageIntro kicker="Picks" title={all ? "Every pick on this install." : "Your picks."} lede="A yellow cell marks a title TOPIC_PICK has copied from the catalog." />
      <SavedBanner saved={oneParam(params, "saved")} error={oneParam(params, "error")} />
      <FilterForm filters={filters} />
      <PickTable rows={rows} base="/picks" />
    </div>
  );
}
