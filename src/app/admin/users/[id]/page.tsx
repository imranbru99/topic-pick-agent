import { notFound } from "next/navigation";
import { PageIntro, SavedBanner } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { oneParam } from "@/lib/validators";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  return (
    <div className="stack">
      <PageIntro kicker={user.role.name} title={user.name} lede={user.email} />
      <SavedBanner saved={oneParam(query, "saved")} error={oneParam(query, "error")} />
      <UserForm
        admin={isAdmin(actor)}
        roles={roles.map((role) => ({ id: role.id, name: role.name }))}
        user={{
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          roleId: user.roleId,
          roleName: user.role.name,
          active: user.active,
          notifyOnFiling: user.notifyOnFiling,
        }}
      />
      {isAdmin(actor) ? (
        <form action={deleteUser} className="card">
          <input type="hidden" name="id" value={user.id} />
          <p>Deleting removes the account and its picks. Staff cannot run this action.</p>
          <label className="check"><input type="checkbox" name="confirm" /> Confirm delete</label>
          <button className="btn" type="submit">Delete account</button>
        </form>
      ) : <p>Staff cannot delete users. The delete action is not on this screen, and the server refuses it.</p>}
    </div>
  );
}
