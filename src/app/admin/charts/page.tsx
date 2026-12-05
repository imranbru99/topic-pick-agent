import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function ChartsPage() {
  await requireDesk();
  const grouped = await prisma.pick.groupBy({
    by: ["word"],
    _count: { _all: true },
    orderBy: { _count: { word: "desc" } },
  });
  const filed = await prisma.pick.groupBy({
    by: ["word"],
    where: { filedTitle: { not: "" } },
    _count: { _all: true },
  });
  const filedMap = new Map(filed.map((row) => [row.word, row._count._all]));
  const max = Math.max(1, ...grouped.map((row) => row._count._all));
  return (
    <div className="stack">
      <PageIntro kicker="Charts" title="Picks by topic word." lede="The bar is the number of picks. The count beside it is how many of those already have a filed title." />
      <div className="card bars">
        {grouped.length === 0 ? <p>No picks yet.</p> : null}
        {grouped.map((row) => (
          <div className="bar-row" key={row.word}>
            <span>{row.word}</span>
            <div className="bar-track" aria-hidden="true">
              <div className="bar-fill" style={{ width: `${Math.round((row._count._all / max) * 100)}%` }} />
            </div>
            <span>{filedMap.get(row.word) || 0} filed / {row._count._all}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
