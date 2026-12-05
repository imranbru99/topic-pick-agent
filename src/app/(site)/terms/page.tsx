import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Topic Pick classroom desk.",
};

export default function TermsPage() {
  return (
    <article className="prose stack">
      <PageIntro kicker="Terms" title="Use the desk as a class record." lede="Topic Pick is a filing tool for stored project titles." />
      <p>You are responsible for the titles you store. TOPIC_PICK will copy them as written. Do not store hazardous chemistry, private medical notes, or another person password.</p>
      <p>Learner accounts pick topics. Staff may add projects and run jobs. Staff cannot edit roles or delete users. Admins can. Keep at least one active admin.</p>
      <p>This install is offered as a school desk with no checkout. Availability follows the machine that holds the SQLite file.</p>
    </article>
  );
}
