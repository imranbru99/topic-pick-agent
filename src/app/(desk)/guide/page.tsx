import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { pickEnabled, publicBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Guide", description: "How to pick a topic and read the filed title." };

export default async function GuidePage() {
  const user = await requireUser();
  const [enabled, brand] = await Promise.all([pickEnabled(), publicBrand()]);
  return (
    <article className="prose stack">
      <PageIntro
        kicker={brand.logName}
        title="How this desk files a title."
        lede={`${brand.companyName} stores the sentence. Your pick names the word. TOPIC_PICK copies the sentence.`}
      />
      <p>Signed in as {user.name} ({user.role}). pickEnabled is {enabled ? "on" : "off"}.</p>
      <ol>
        <li>Open the catalog and read the title already stored for a word such as bridges or magnets.</li>
        <li>Pick that word. Add a note if the teacher asked for one. The note is not the title.</li>
        <li>Wait for the job. An admin runs it from the jobs screen, or the server runs npm run jobs.</li>
        <li>Open Filed. The yellow cell sits beside the stored title only.</li>
      </ol>
      <p>Staff may add projects. Staff cannot change roles or delete accounts. Those buttons are absent for staff, and the server actions refuse the request if it is sent anyway.</p>
      <p>If two topics ever shared one title, the job would stop instead of filing a shared sentence. Each word on this seed has its own title.</p>
    </article>
  );
}
