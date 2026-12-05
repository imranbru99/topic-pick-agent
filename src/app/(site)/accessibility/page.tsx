import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How the Topic Pick stem grid stays readable in light and dark themes.",
};

export default function AccessibilityPage() {
  return (
    <article className="prose stack">
      <PageIntro kicker="Accessibility" title="The yellow cell is never the only signal." lede="A filed title is written in words beside one yellow cell. Waiting picks say Waiting for TOPIC_PICK." />
      <p>Light grid uses dark green ink on a pale graph paper. Dark grid uses pale ink on a deep green paper. The yellow cell stays yellow in both, and body text is not placed on that yellow.</p>
      <p>Buttons and links show a visible focus outline. The header includes a skip link to the main content. Tables use header cells. The theme control is a button with a pressed state, labelled Light grid or Dark grid.</p>
      <p>The grid background is decorative. Content sits on solid cards so the lines do not run through the text.</p>
    </article>
  );
}
