import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function PermissionsPage() {
  await requireDesk();
  const [roles, permissions] = await Promise.all([
    prisma.role.findMany({ include: { permissions: true }, orderBy: { name: "asc" } }),
    prisma.permission.findMany({ orderBy: { key: "asc" } }),
  ]);
  return (
    <div className="stack">
      <PageIntro kicker="Permissions" title="Which role holds which key." lede="A yellow cell means the role has that permission. Staff never receive users.delete or roles.write from the seed." />
      <div className="table-wrap">
        <table className="matrix">
          <thead>
            <tr>
              <th>Key</th>
              {roles.map((role) => <th key={role.id}>{role.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <th>{permission.key}</th>
                {roles.map((role) => {
                  const on = role.permissions.some((row) => row.permissionId === permission.id);
                  return <td key={role.id} className={on ? "on" : ""}>{on ? "Yes" : ""}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
