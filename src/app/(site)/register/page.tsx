import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a Topic Pick learner account.",
};

export default async function RegisterPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");
  return (
    <div className="split">
      <div className="stack">
        <PageIntro kicker="Register" title="A learner account." lede="Registration creates a USER role. You can pick a topic and read the title TOPIC_PICK files." />
        <RegisterForm />
        <p><Link href="/login">Already have an account</Link></p>
      </div>
      <aside className="card">
        <h2>What you can do</h2>
        <p>Browse the catalog, pick one stored topic, and export your own rows. Adding projects and running jobs stay with staff and admin.</p>
      </aside>
    </div>
  );
}
