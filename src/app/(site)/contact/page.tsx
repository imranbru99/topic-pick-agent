import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a message to the Topic Pick desk. The form stores it on this install and does not send email.",
};

export default async function ContactPage() {
  const user = await getSessionUser();
  return (
    <div className="split">
      <div className="stack">
        <PageIntro
          kicker="Contact"
          title="Write to the desk."
          lede="The form saves a message for an admin to read. It does not send email and it does not leave this install."
        />
        <ContactForm name={user?.name || ""} email={user?.email || ""} />
      </div>
      <aside className="card stack">
        <h2>People</h2>
        <p>Install inbox: hello@topicpick.test</p>
        <p>Imran Ahmed<br />me@imrandev.bd<br /><a href="https://github.com/imranbru99">github.com/imranbru99</a></p>
        <p>For a stored title that looks wrong, name the topic word. The admin compares it with the catalog row.</p>
      </aside>
    </div>
  );
}
