import { PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <PageIntro kicker="New account" title="Add a person to the desk." lede={isAdmin(actor) ? "Choose ADMIN, STAFF, or USER." : "Staff accounts create learners. The role stays USER."} />
      <UserForm roles={roles.map((role) => ({ id: role.id, name: role.name }))} admin={isAdmin(actor)} />
    </div>
  );
}
