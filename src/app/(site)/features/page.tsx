import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Features",
  description: "Roles, the pickEnabled flag, TOPIC_PICK jobs, CSV export, journal, and a light or dark stem grid.",
};

const FEATURES = [
  ["Stored projects", "A unique topic word, one project title, materials, and a classroom caution."],
  ["Learner picks", "The learner chooses a word. The pick queues TOPIC_PICK."],
  ["Exact filing", "The job writes the stored title and no other title from the shelf."],
  ["pickEnabled", "Turn filing off. Due jobs then skip and leave the filed title as it was."],
  ["Jobs", "Run the queue from the admin button or with npm run jobs. No Redis."],
  ["Roles", "Admin, staff, and learner. Staff may add projects and cannot delete users or edit roles."],
  ["CSV", "Learners download their picks. Desk roles can download the full pick list and the catalog."],
  ["Journal", "Real notes on paper bridges, magnets, and the filing rule."],
  ["Theme", "Light grid or dark grid, remembered in the browser. One yellow cell in both."],
];

export default function FeaturesPage() {
  return (
    <div className="stack">
      <PageIntro
        kicker="What the desk holds"
        title="A full install for one classroom rule."
        lede="Public pages, a learner desk, and an admin studio share the same catalog."
      />
      <div className="cards">
        {FEATURES.map(([title, body]) => (
          <article className="card" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
