import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({ include: { _count: { select: { permissions: true, users: true } } }, orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Roles" title="ADMIN, STAFF, and USER." lede="Staff can read this list. Only an admin can change the permission set, and the server action checks that role." />
      <div className="cards">
        {roles.map((role) => (
          <article className="card" key={role.id}>
            <h2><Link href={`/admin/roles/${role.id}`}>{role.name}</Link></h2>
            <p>{role.description}</p>
            <p>{role._count.permissions} permissions · {role._count.users} accounts</p>
          </article>
        ))}
      </div>
    </div>
  );
}
