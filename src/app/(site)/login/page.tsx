import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { safeNext } from "@/lib/validators";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Topic Pick desk.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");
  const params = await searchParams;
  const next = safeNext(params.next || "/dashboard");
  return (
    <div className="split">
      <div className="stack">
        <PageIntro kicker="Sign in" title="Open your desk." lede="Use the account the school gave you. A new learner can register and pick topics." />
        <LoginForm next={next} />
        <p><Link href="/register">Create a learner account</Link></p>
      </div>
      <aside className="card">
        <h2>Seed accounts</h2>
        <p>admin@topicpick.test</p>
        <p>staff@topicpick.test</p>
        <p>user@topicpick.test</p>
        <p className="muted">Passwords are in the README for this local install. Do not reuse them on a public server.</p>
      </aside>
    </div>
  );
}
