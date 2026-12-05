import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminBlogPage() {
  await requirePermission("blog.write");
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Journal" title="Posts on the public site." lede="Drafts stay off the public journal until published is on." />
      <div className="actions"><Link className="btn btn-ink" href="/admin/blog/new">New post</Link></div>
      <div className="table-wrap">
        <table className="table">
          <thead><tr><th>Title</th><th>Slug</th><th>State</th></tr></thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td><Link href={`/admin/blog/${post.id}`}>{post.title}</Link></td>
                <td>{post.slug}</td>
                <td>{post.published ? "Published" : "Draft"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
