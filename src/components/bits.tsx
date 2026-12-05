import Link from "next/link";
import { dayLabel } from "@/lib/dates";
import type { PickRow, ProjectRow } from "@/lib/types";

export function YellowCell({ label = "Stem grid with one yellow cell", large = false }: { label?: string; large?: boolean }) {
  return (
    <div className={large ? "stem-mark stem-mark-lg" : "stem-mark"} role="img" aria-label={label}>
      {Array.from({ length: 16 }, (_, index) => (
        <span key={index} className={index === 6 ? "cell cell-yellow" : "cell"} />
      ))}
    </div>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return (
    <header className="intro">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </header>
  );
}

const ERRORS: Record<string, string> = {
  confirm: "Tick the confirm box before deleting.",
  self: "You cannot delete the account you are signed in with.",
  "last-admin": "Keep at least one active admin account.",
  email: "Enter a valid support email.",
  description: "The role description needs at least 8 characters.",
  "admin-empty": "The admin role keeps at least one permission.",
  "in-use": "That project still has picks, so it stays on file.",
  missing: "Check the required fields and save again.",
};

export function SavedBanner({ saved, error }: { saved?: string; error?: string }) {
  if (error) return <p className="flash flash-bad" role="alert">{ERRORS[error] || "That action was not saved."}</p>;
  if (saved) return <p className="flash flash-ok" role="status">Saved.</p>;
  return null;
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="empty">{children}</p>;
}

export function StatGrid({ items }: { items: Array<{ label: string; value: number | string; href?: string }> }) {
  return (
    <div className="stats">
      {items.map((item) => {
        const body = (
          <>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </>
        );
        return item.href ? (
          <Link key={item.label} href={item.href} className="stat">
            {body}
          </Link>
        ) : (
          <div key={item.label} className="stat">
            {body}
          </div>
        );
      })}
    </div>
  );
}

export function FiledTitle({ title }: { title: string }) {
  if (!title) return <span className="wait">Waiting for TOPIC_PICK</span>;
  return (
    <span className="filed">
      <span className="mini-yellow" aria-hidden="true" />
      {title}
    </span>
  );
}

export function PickTable({ rows, base }: { rows: PickRow[]; base: string }) {
  if (rows.length === 0) return <Empty>No picks match this view.</Empty>;
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Day</th>
            <th>Learner</th>
            <th>Topic word</th>
            <th>Filed title</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{dayLabel(row.pickedOn)}</td>
              <td>{row.learner}</td>
              <td><Link href={`${base}/${row.id}`}>{row.word}</Link></td>
              <td><FiledTitle title={row.filedTitle} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ProjectTable({ rows, base }: { rows: ProjectRow[]; base?: string }) {
  if (rows.length === 0) return <Empty>No stored projects yet.</Empty>;
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Topic word</th>
            <th>Stored title</th>
            <th>Materials</th>
            <th>Picks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                {base ? <Link href={`${base}/${row.id}`}>{row.word}</Link> : row.word}
                {row.active ? null : <span className="wait"> paused</span>}
              </td>
              <td>{row.title}</td>
              <td>{row.materials}</td>
              <td>{row.picks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FilterForm({
  filters,
  showOwner,
}: {
  filters: { q: string; filed: string; from: string; to: string; ownerId: string };
  showOwner?: boolean;
}) {
  return (
    <form className="filters" method="get">
      <label>
        Search
        <input name="q" defaultValue={filters.q} placeholder="word, title, or name" />
      </label>
      <label>
        Filed
        <select name="filed" defaultValue={filters.filed}>
          <option value="">Any</option>
          <option value="yes">Filed</option>
          <option value="no">Waiting</option>
        </select>
      </label>
      <label>
        From
        <input name="from" type="date" defaultValue={filters.from} />
      </label>
      <label>
        To
        <input name="to" type="date" defaultValue={filters.to} />
      </label>
      {showOwner ? (
        <label>
          Learner id
          <input name="ownerId" defaultValue={filters.ownerId} />
        </label>
      ) : null}
      <button className="btn" type="submit">Filter</button>
    </form>
  );
}
