import { PageIntro, SavedBanner } from "@/components/bits";
import { prisma } from "@/lib/db";
import { oneParam } from "@/lib/validators";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function AdminPricingPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requirePermission("content.write");
  const params = await searchParams;
  const rows = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <PageIntro kicker="Pricing" title="Labels for this install." lede="There is still no checkout. These cards only describe who the desk is for." />
      <SavedBanner saved={oneParam(params, "saved")} error={oneParam(params, "error")} />
      {rows.map((row) => (
        <form action={savePlan} className="card form-grid" key={row.id}>
          <input type="hidden" name="id" value={row.id} />
          <label>Name<input name="name" defaultValue={row.name} /></label>
          <label>Price<input name="price" defaultValue={row.price} /></label>
          <label>Period<input name="period" defaultValue={row.period} /></label>
          <label>Description<textarea name="description" defaultValue={row.description} /></label>
          <label>Features, one per line<textarea name="features" defaultValue={row.features} /></label>
          <label>Order<input name="sortOrder" type="number" defaultValue={row.sortOrder} /></label>
          <label className="check"><input type="checkbox" name="highlighted" defaultChecked={row.highlighted} /> Highlight</label>
          <button className="btn" type="submit">Save plan</button>
        </form>
      ))}
      {rows.map((row) => (
        <form action={deletePlan} key={`del-${row.id}`}>
          <input type="hidden" name="id" value={row.id} />
          <button className="btn btn-small" type="submit">Remove {row.name}</button>
        </form>
      ))}
      <h2>Add a plan</h2>
      <form action={savePlan} className="card form-grid">
        <label>Name<input name="name" required /></label>
        <label>Price<input name="price" required defaultValue="Included" /></label>
        <label>Period<input name="period" defaultValue="this install" /></label>
        <label>Description<textarea name="description" required /></label>
        <label>Features, one per line<textarea name="features" /></label>
        <label>Order<input name="sortOrder" type="number" defaultValue={rows.length + 1} /></label>
        <button className="btn btn-ink" type="submit">Add plan</button>
      </form>
    </div>
  );
}
