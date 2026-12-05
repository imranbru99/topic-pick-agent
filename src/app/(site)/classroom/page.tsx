import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Classroom",
  description: "Safe classroom builds for Topic Pick: paper, magnets, cardboard, foil, string, and light. No hazardous chemistry.",
};

export default function ClassroomPage() {
  return (
    <article className="prose stack">
      <PageIntro
        kicker="Safe builds"
        title="Hands-on projects that stay on the desk."
        lede="Every stored title is a classroom build an adult can supervise with ordinary materials. Hazardous chemistry is out of scope."
      />
      <h2>Paper bridge</h2>
      <p>Fold or roll sheets of paper into a span between two desks. Set one hardcover book on the middle. If the span fails, add a fold, not a new chemical. Keep fingers clear when the book goes down.</p>
      <h2>Two magnets</h2>
      <p>Place two ceramic bar magnets and one paper clip on a tray. Learners predict attract or repel, then test. Magnets stay on the tray. Loose magnets are a swallowing hazard for young children, so this build is for a supervised class.</p>
      <h2>Other shelf mates</h2>
      <ul>
        <li>A cardboard ramp that rolls a marble into a cup. The marble stays on the table.</li>
        <li>A foil boat in a bowl of water, loaded with paper clips.</li>
        <li>A cardboard sundial on a sunny windowsill. Nobody looks at the sun.</li>
        <li>A ruler lever, with an eraser as the fulcrum, lifting a closed pencil case.</li>
        <li>Two mirrors bouncing a flashlight onto a paper target. The beam points at the card.</li>
        <li>A paper kite on a short string in a clear hallway.</li>
      </ul>
      <p>If a title mentions an acid, a solvent, a burner, or a reaction, the project form refuses it. The catalog is a build list, not a lab manual.</p>
    </article>
  );
}
