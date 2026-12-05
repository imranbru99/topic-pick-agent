import { FilterForm, PageIntro, PickTable, SavedBanner } from "@/components/bits";
import { loadPicks, pickWhere } from "@/lib/queries";
import { oneParam, readPickFilters } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export default async function AdminPicksPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePermission("picks.read.all");
  const params = await searchParams;
  const filters = readPickFilters(params);
  const rows = await loadPicks(pickWhere(filters));
  return (
    <div className="stack">
      <PageIntro kicker="Picks" title="Every learner pick." lede="Filter for waiting rows when the queue still has work." />
      <SavedBanner saved={oneParam(params, "saved")} />
      <FilterForm filters={filters} showOwner />
      <PickTable rows={rows} base="/admin/picks" />
    </div>
  );
}
