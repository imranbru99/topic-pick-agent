import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "About",
  description: "Topic Pick is a classroom desk for stored STEM project titles. A pick files the title already on the shelf.",
};

export default function AboutPage() {
  return (
    <article className="prose stack">
      <PageIntro
        kicker="About the desk"
        title="A shelf of project titles, not a writer."
        lede="Topic Pick is for a class that already knows the build. The desk remembers which sentence belongs to which topic word."
      />
      <p>Nadia Quill keeps the install at Greenfield School. Omar Voss adds projects from the staff desk. Priya Sen picks a topic and waits for TOPIC_PICK to file the title that was stored for that word.</p>
      <p>The work is physical and small: paper, cardboard, foil, string, ceramic magnets, a marble, a flashlight, a bean in a cup. Chemistry sets stay out of the catalog. The save action refuses titles that name lab acids, solvents, or other hazardous chemistry.</p>
      <p>Accounts are ADMIN, STAFF, and USER. Staff may add projects. Staff cannot edit roles or delete users. Those refusals live in the server actions.</p>
      <p>The public pages, the learner desk, and the admin screens share one SQLite file. Dark grid and light grid are a browser setting. Nothing on this install sends email, takes payment, or calls a live model.</p>
    </article>
  );
}
