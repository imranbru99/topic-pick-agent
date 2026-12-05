import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { isoDate, monthLabel, parseDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { oneParam } from "@/lib/validators";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Calendar", description: "Picks laid out on a month grid." };

export default async function CalendarPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser();
  const params = await searchParams;
  const raw = oneParam(params, "month");
  const anchor = parseDay(raw ? `${raw}-01` : "") || new Date();
  const year = anchor.getFullYear();
  const month = anchor.getMonth();
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 1);
  const all = can(user, "picks.read.all");
  const picks = await prisma.pick.findMany({
    where: { pickedOn: { gte: start, lt: end }, ...(all ? {} : { userId: user.id }) },
    orderBy: { pickedOn: "asc" },
  });
  const byDay = new Map<string, typeof picks>();
  for (const pick of picks) {
    const key = isoDate(pick.pickedOn);
    const list = byDay.get(key) || [];
    list.push(pick);
    byDay.set(key, list);
  }
  const pad = start.getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const prev = new Date(year, month - 1, 1);
  const next = new Date(year, month + 1, 1);
  const cells: Array<{ day: number | null; key: string }> = [];
  for (let i = 0; i < pad; i += 1) cells.push({ day: null, key: `pad-${i}` });
  for (let day = 1; day <= days; day += 1) cells.push({ day, key: isoDate(new Date(year, month, day)) });

  return (
    <div className="stack">
      <PageIntro kicker="Calendar" title={monthLabel(year, month)} lede="Each day lists the topic words picked on that date." />
      <div className="actions">
        <Link className="btn" href={`/calendar?month=${isoDate(prev).slice(0, 7)}`}>Previous</Link>
        <Link className="btn" href={`/calendar?month=${isoDate(next).slice(0, 7)}`}>Next</Link>
      </div>
      <div className="calendar">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((label) => (
          <div className="cal-head" key={label}>{label}</div>
        ))}
        {cells.map((cell) => (
          <div className={cell.day ? "cal-day" : "cal-day cal-pad"} key={cell.key}>
            {cell.day ? (
              <>
                <strong>{cell.day}</strong>
                <ul>
                  {(byDay.get(cell.key) || []).map((pick) => (
                    <li key={pick.id}><Link href={`/picks/${pick.id}`}>{pick.word}</Link></li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
