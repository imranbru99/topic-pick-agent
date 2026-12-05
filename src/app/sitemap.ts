import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.APP_URL || "http://localhost:3000";
  const paths = [
    "",
    "/about",
    "/how-it-works",
    "/the-rule",
    "/classroom",
    "/catalog",
    "/features",
    "/pricing",
    "/faq",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
    "/boundaries",
    "/accessibility",
    "/login",
    "/register",
  ];
  const entries: MetadataRoute.Sitemap = paths.map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.6,
  }));
  try {
    const posts = await prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } });
    for (const post of posts) {
      entries.push({ url: `${base}/blog/${post.slug}`, lastModified: post.updatedAt, changeFrequency: "monthly", priority: 0.5 });
    }
  } catch {
    return entries;
  }
  return entries;
}
