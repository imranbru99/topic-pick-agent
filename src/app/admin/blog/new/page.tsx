import { PageIntro } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export default async function NewPostPage() {
  await requirePermission("blog.write");
  return (
    <div className="stack">
      <PageIntro kicker="New post" title="Write a classroom note." lede="Separate paragraphs with a blank line. The public page splits on that gap." />
      <PostForm />
    </div>
  );
}
