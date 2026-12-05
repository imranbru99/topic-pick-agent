import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { dayLabel } from "@/lib/dates";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on stored project titles, paper bridges, and classroom magnets.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Journal" title="Notes from the classroom shelf." lede="These posts explain the filing rule and two builds that ship with the seed." />
      {posts.map((post) => (
        <article className="card" key={post.id}>
          <p className="kicker">{dayLabel(post.publishedAt)} · {post.authorName}</p>
          <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
