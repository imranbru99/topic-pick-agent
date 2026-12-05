import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about TOPIC_PICK, pickEnabled, staff limits, and classroom safety.",
};

const FAQS = [
  ["Does Topic Pick write a project title?", "No. An admin or staff member types the title. TOPIC_PICK copies that string onto the pick."],
  ["What does a bridges pick file?", "On a fresh seed it files “A paper bridge that holds a book.” It does not file the magnet title."],
  ["What is pickEnabled?", "An install flag. When it is off, a due job records a skip and leaves the filed title unchanged."],
  ["Can staff delete a user?", "No. The delete action checks for an admin role and refuses staff, even if a permission row were added later."],
  ["Can staff edit roles?", "No. The role action refuses staff. A staff user form cannot change a role id."],
  ["Can staff add a project?", "Yes. Staff hold projects.write and can store a topic word with its title."],
  ["Is there email?", "No. Contact messages stay in the database. Notices stay in the app."],
  ["Are the projects chemistry labs?", "No. The catalog is paper, magnets, cardboard, foil, string, water, and light. The form blocks hazardous chemistry terms."],
];

export default function FaqPage() {
  return (
    <div className="stack">
      <PageIntro kicker="Questions" title="Straight answers from the desk." lede="The short version of the rule, the roles, and the limits." />
      {FAQS.map(([q, a]) => (
        <article className="card" key={q}>
          <h2>{q}</h2>
          <p>{a}</p>
        </article>
      ))}
    </div>
  );
}
