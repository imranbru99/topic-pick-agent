import { notFound } from "next/navigation";
import { PageIntro, SavedBanner } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { oneParam } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div className="stack">
      <PageIntro kicker={post.published ? "Published" : "Draft"} title={post.title} lede={post.excerpt} />
      <SavedBanner saved={oneParam(query, "saved")} />
      <PostForm post={post} />
    </div>
  );
}
