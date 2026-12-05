import { PageIntro, SavedBanner } from "@/components/bits";
import { prisma } from "@/lib/db";
import { oneParam } from "@/lib/validators";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePermission("content.write");
  const params = await searchParams;
  const rows = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Quotes" title="Lines on the home page." lede="Short notes from teachers who use the stored-title rule." />
      <SavedBanner saved={oneParam(params, "saved")} error={oneParam(params, "error")} />
      {rows.map((row) => (
        <form action={saveTestimonial} className="card form-grid" key={row.id}>
          <input type="hidden" name="id" value={row.id} />
          <label>Name<input name="name" defaultValue={row.name} /></label>
          <label>Role<input name="role" defaultValue={row.role} /></label>
          <label>Quote<textarea name="quote" defaultValue={row.quote} /></label>
          <label>Order<input name="sortOrder" type="number" defaultValue={row.sortOrder} /></label>
          <label className="check"><input type="checkbox" name="published" defaultChecked={row.published} /> Published</label>
          <button className="btn" type="submit">Save quote</button>
        </form>
      ))}
      {rows.map((row) => (
        <form action={deleteTestimonial} key={`del-${row.id}`}>
          <input type="hidden" name="id" value={row.id} />
          <button className="btn btn-small" type="submit">Remove {row.name}</button>
        </form>
      ))}
      <h2>Add a quote</h2>
      <form action={saveTestimonial} className="card form-grid">
        <label>Name<input name="name" required /></label>
        <label>Role<input name="role" required /></label>
        <label>Quote<textarea name="quote" required /></label>
        <label>Order<input name="sortOrder" type="number" defaultValue={rows.length + 1} /></label>
        <label className="check"><input type="checkbox" name="published" defaultChecked /> Published</label>
        <button className="btn btn-ink" type="submit">Add quote</button>
      </form>
    </div>
  );
}
