import Link from "next/link";
import { PageIntro, YellowCell } from "@/components/bits";
import { prisma } from "@/lib/db";
import { PAPER_BRIDGE_TITLE, MAGNET_CLIP_TITLE } from "@/lib/rule";

export default async function HomePage() {
  const [projects, posts, quotes] = await Promise.all([
    prisma.topicProject.findMany({ where: { active: true }, orderBy: { word: "asc" }, take: 4 }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 3 }),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Topic Pick",
    applicationCategory: "EducationalApplication",
    description: "A classroom desk that files the project title stored for a topic word. TOPIC_PICK does not generate a title.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="stack">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <PageIntro
          kicker="Stem grid, one yellow cell"
          title="Pick a topic. File the stored title."
          lede="An admin stores a topic word and the project title that belongs to it. A learner picks the word. TOPIC_PICK files that stored title and leaves every other title on the shelf."
        />
        <div className="card stack">
          <YellowCell large label="Four by four stem grid with one yellow cell" />
          <p>The mark is a stem grid. One cell is yellow. That cell is the filed title, and the text beside it says which title was copied.</p>
        </div>
      </section>

      <section className="cards">
        <article className="card">
          <h2>1. Store the title</h2>
          <p>Staff and admins write the topic word and the exact project sentence. Bridges stores “{PAPER_BRIDGE_TITLE}”</p>
        </article>
        <article className="card">
          <h2>2. Pick the word</h2>
          <p>A learner chooses a topic from the catalog. The pick remembers the word. It does not invent a build.</p>
        </article>
        <article className="card">
          <h2>3. File that title only</h2>
          <p>TOPIC_PICK looks up the word and copies the stored title. A bridges pick files the paper-bridge title, not “{MAGNET_CLIP_TITLE}”</p>
        </article>
      </section>

      <section className="split">
        <div className="card">
          <h2>On the shelf</h2>
          <ul>
            {projects.map((project) => (
              <li key={project.id}><strong>{project.word}.</strong> {project.title}</li>
            ))}
          </ul>
          <Link href="/catalog">Read the full catalog</Link>
        </div>
        <div className="card">
          <h2>No generator</h2>
          <p>There is no model, no title mixer, and no template that writes “a project about” plus the word. If the word is missing from the catalog, the job stops.</p>
          <div className="actions">
            <Link className="btn btn-ink" href="/the-rule">See the rule</Link>
            <Link className="btn" href="/register">Open a learner desk</Link>
          </div>
        </div>
      </section>

      <section className="cards">
        {quotes.map((quote) => (
          <blockquote className="card quote" key={quote.id}>
            <p>{quote.quote}</p>
            <footer>{quote.name}, {quote.role}</footer>
          </blockquote>
        ))}
      </section>

      <section>
        <h2>From the journal</h2>
        <div className="cards">
          {posts.map((post) => (
            <article className="card" key={post.id}>
              <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
