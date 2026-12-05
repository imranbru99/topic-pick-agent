import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Topic Pick files stored classroom titles. It is not a science authority or a hazard assessment.",
};

export default function DisclaimerPage() {
  return (
    <article className="prose stack">
      <PageIntro kicker="Disclaimer" title="A filing desk, not a lab authority." lede="The titles are sentences a teacher stored. They are not generated advice and they are not a safety certificate." />
      <p>Supervise marbles, magnets, water, and flashlights the way you would in any class. Ceramic magnets stay on the tray. Do not look at the sun while using the sundial. The paper bridge uses a book, so keep hands clear.</p>
      <p>Topic Pick blocks a list of hazardous chemistry terms. That block is a desk rule, not a complete chemical inventory. If a build feels unsafe, leave it off the catalog.</p>
    </article>
  );
}
