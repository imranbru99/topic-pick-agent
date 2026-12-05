import type { Prisma } from "@prisma/client";
import { parseDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import type { PickFilters, PickRow, ProjectRow } from "@/lib/types";

export function pickWhere(filters: PickFilters, ownerLock?: string): Prisma.PickWhereInput {
  const where: Prisma.PickWhereInput = {};
  if (ownerLock) where.userId = ownerLock;
  else if (filters.ownerId) where.userId = filters.ownerId;

  if (filters.q) {
    where.OR = [
      { word: { contains: filters.q } },
      { filedTitle: { contains: filters.q } },
      { note: { contains: filters.q } },
      { user: { name: { contains: filters.q } } },
    ];
  }

  if (filters.filed === "yes") where.filedTitle = { not: "" };
  if (filters.filed === "no") where.filedTitle = "";

  const from = parseDay(filters.from);
  const to = parseDay(filters.to);
  if (from || to) {
    const pickedOn: Prisma.DateTimeFilter = {};
    if (from) pickedOn.gte = from;
    if (to) {
      const end = new Date(to);
      end.setDate(end.getDate() + 1);
      pickedOn.lt = end;
    }
    where.pickedOn = pickedOn;
  }

  return where;
}

const pickInclude = { user: true } as const;

export async function loadPicks(where: Prisma.PickWhereInput) {
  const rows = await prisma.pick.findMany({
    where,
    include: pickInclude,
    orderBy: [{ pickedOn: "desc" }, { createdAt: "desc" }],
  });
  return rows.map(toPickRow);
}

export function toPickRow(row: {
  id: string;
  word: string;
  filedTitle: string;
  note: string;
  pickedOn: Date;
  user: { name: string; email: string };
}): PickRow {
  return {
    id: row.id,
    word: row.word,
    filedTitle: row.filedTitle,
    note: row.note,
    pickedOn: row.pickedOn,
    learner: row.user.name,
    email: row.user.email,
  };
}

export async function loadProjects(): Promise<ProjectRow[]> {
  const rows = await prisma.topicProject.findMany({
    orderBy: { word: "asc" },
    include: { _count: { select: { picks: true } } },
  });
  return rows.map((row) => ({
    id: row.id,
    word: row.word,
    title: row.title,
    materials: row.materials,
    caution: row.caution,
    active: row.active,
    picks: row._count.picks,
  }));
}

export async function deskCounts(userId: string, all: boolean) {
  const where = all ? {} : { userId };
  const [picks, filed, waiting, projects, pendingJobs] = await Promise.all([
    prisma.pick.count({ where }),
    prisma.pick.count({ where: { ...where, filedTitle: { not: "" } } }),
    prisma.pick.count({ where: { ...where, filedTitle: "" } }),
    prisma.topicProject.count({ where: { active: true } }),
    prisma.job.count({ where: { status: "pending" } }),
  ]);
  return { picks, filed, waiting, projects, pendingJobs };
}
