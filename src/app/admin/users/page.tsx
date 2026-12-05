import Link from "next/link";
import { PageIntro, SavedBanner } from "@/components/bits";
import { prisma } from "@/lib/db";
import { oneParam } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export default async function UsersPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePermission("users.read");
  const params = await searchParams;
  const users = await prisma.user.findMany({ include: { role: true }, orderBy: { email: "asc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Accounts" title="Who can use the desk." lede="Staff can update contact details. Staff cannot change a role or delete an account." />
      <SavedBanner saved={oneParam(params, "saved")} />
      <div className="actions"><Link className="btn btn-ink" href="/admin/users/new">Add an account</Link></div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Active</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td><Link href={`/admin/users/${user.id}`}>{user.name}</Link></td>
                <td>{user.email}</td>
                <td>{user.role.name}</td>
                <td>{user.active ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
