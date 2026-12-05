import type { Metadata } from "next";
import { PageIntro, SavedBanner } from "@/components/bits";
import { oneParam } from "@/lib/validators";
import { savePreferences } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Settings", description: "Notice preference for filed titles." };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser();
  const params = await searchParams;
  return (
    <div className="stack">
      <PageIntro kicker="Settings" title="Notices on this account." lede="The pickEnabled flag is an install setting. Admins and staff change it from the admin settings screen." />
      <SavedBanner saved={oneParam(params, "saved")} />
      <form action={savePreferences} className="card form-grid">
        <label className="check">
          <input type="checkbox" name="notifyOnFiling" defaultChecked={user.notifyOnFiling} />
          Leave a notice when TOPIC_PICK files a title for me
        </label>
        <button className="btn btn-ink" type="submit">Save preference</button>
      </form>
    </div>
  );
}
