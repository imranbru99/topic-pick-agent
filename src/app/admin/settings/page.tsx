import { PageIntro, SavedBanner } from "@/components/bits";
import { prisma } from "@/lib/db";
import { oneParam } from "@/lib/validators";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function AdminSettingsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePermission("settings.write");
  const params = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return (
    <div className="stack">
      <PageIntro
        kicker="Settings"
        title="Install name and the pickEnabled flag."
        lede="When pickEnabled is off, TOPIC_PICK writes a skip in the audit log and leaves each filed title unchanged."
      />
      <SavedBanner saved={oneParam(params, "saved")} error={oneParam(params, "error")} />
      <form action={saveSettings} className="card form-grid">
        <label>Company name<input name="companyName" defaultValue={map.get("companyName") || "Topic Pick"} /></label>
        <label>Support email<input name="supportEmail" type="email" defaultValue={map.get("supportEmail") || "hello@topicpick.test"} /></label>
        <label>Log name<input name="logName" defaultValue={map.get("logName") || "Stored project titles"} /></label>
        <label className="check">
          <input type="checkbox" name="pickEnabled" defaultChecked={(map.get("pickEnabled") || "true") === "true"} />
          pickEnabled
        </label>
        <button className="btn btn-ink" type="submit">Save settings</button>
      </form>
    </div>
  );
}
