import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { can } from "@/lib/permissions";
import { loadProjects } from "@/lib/queries";
import { getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !can(user, "projects.read")) return new NextResponse("Not allowed.", { status: 403 });
  const rows = await loadProjects();
  const csv = toCsv([
    ["word", "title", "materials", "caution", "active", "picks"],
    ...rows.map((row) => [row.word, row.title, row.materials, row.caution, row.active ? "yes" : "no", row.picks]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"topic-pick-projects.csv\"",
    },
  });
}
