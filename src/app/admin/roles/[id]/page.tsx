import { notFound } from "next/navigation";
import { PageIntro, SavedBanner } from "@/components/bits";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { oneParam } from "@/lib/validators";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export default async function RoleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <div className="stack">
      <PageIntro kicker="Role" title={role.name} lede={role.description} />
      <SavedBanner saved={oneParam(query, "saved")} error={oneParam(query, "error")} />
      {isAdmin(actor) ? (
        <form action={saveRole} className="card form-grid">
          <input type="hidden" name="id" value={role.id} />
          <label>Description<textarea name="description" defaultValue={role.description} maxLength={400} /></label>
          <fieldset>
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label className="check" key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                {permission.name} — {permission.key}
              </label>
            ))}
          </fieldset>
          <button className="btn btn-ink" type="submit">Save role</button>
        </form>
      ) : (
        <div className="card">
          <p>Staff cannot edit roles. This screen is read only, and the save action refuses a staff request.</p>
          <ul>
            {permissions.filter((permission) => selected.has(permission.id)).map((permission) => (
              <li key={permission.id}>{permission.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
