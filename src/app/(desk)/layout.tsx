import { DeskShell } from "@/components/shells";
import { requireUser } from "@/server/session";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <DeskShell user={user}>{children}</DeskShell>;
}
