import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata: Metadata = {
  title: "Forbidden",
  description: "That Topic Pick action is outside this account role.",
};

export default function ForbiddenPage() {
  return (
    <div className="stack">
      <PageIntro
        kicker="Forbidden"
        title="This account cannot open that action."
        lede="Learners stay on the desk. Staff cannot edit roles or delete users. The server action checks the role, not only the menu."
      />
      <div className="actions">
        <Link className="btn btn-ink" href="/dashboard">Desk</Link>
        <Link className="btn" href="/">Home</Link>
      </div>
    </div>
  );
}
