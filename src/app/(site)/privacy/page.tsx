import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Topic Pick stores about accounts, picks, and contact messages.",
};

export default function PrivacyPage() {
  return (
    <article className="prose stack">
      <PageIntro kicker="Privacy" title="Data stays on this install." lede="Topic Pick keeps account details, picks, and messages in the local SQLite file." />
      <p>An account stores a name, email, optional phone and address, a password hash, a role, and whether you want a notice when a title is filed. The session is an httpOnly JWT cookie signed with HS256. It lasts seven days.</p>
      <p>A pick stores the topic word, the day, an optional note, and later the filed title. Contact messages store the text you typed. There is no outbound email, no payment profile, and no upload folder.</p>
      <p>Admins can export picks to CSV. Learners can export their own rows. Ask the school admin if you want an account closed. Deleting an account removes its picks and notices.</p>
    </article>
  );
}
