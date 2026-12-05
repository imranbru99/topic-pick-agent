import type { Metadata } from "next";
import { PageIntro, SavedBanner } from "@/components/bits";
import { PasswordForm, ProfileForm } from "@/components/forms";
import { oneParam } from "@/lib/validators";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Profile", description: "Your Topic Pick account details." };

export default async function ProfilePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser();
  const params = await searchParams;
  return (
    <div className="stack">
      <PageIntro kicker="Profile" title={user.name} lede={`${user.email} · ${user.role}`} />
      <SavedBanner saved={oneParam(params, "saved")} />
      <ProfileForm name={user.name} email={user.email} phone={user.phone} address={user.address} />
      <h2>Password</h2>
      <PasswordForm />
    </div>
  );
}
