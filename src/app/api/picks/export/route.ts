import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const scope = new URL(request.url).searchParams.get("scope");
  const all = scope === "all" && can(user, "export.picks");
  const rows = await prisma.pick.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: true, project: true },
    orderBy: { pickedOn: "desc" },
  });
  const csv = toCsv([
    ["pickedOn", "learner", "email", "word", "storedTitle", "filedTitle", "note", "filingLine"],
    ...rows.map((row) => [
      isoDate(row.pickedOn),
      row.user.name,
      row.user.email,
      row.word,
      row.project.title,
      row.filedTitle,
      row.note,
      row.filingLine,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"topic-pick-picks.csv\"",
    },
  });
}
