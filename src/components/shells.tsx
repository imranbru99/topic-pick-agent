import Link from "next/link";
import { YellowCell } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SessionUser } from "@/lib/types";
import { logout } from "@/server/auth-actions";

const SITE_LINKS = [
  ["/how-it-works", "How it works"],
  ["/the-rule", "The rule"],
  ["/classroom", "Classroom"],
  ["/catalog", "Catalog"],
  ["/pricing", "Pricing"],
  ["/blog", "Journal"],
  ["/faq", "FAQ"],
];

export function SiteShell({
  user,
  brand,
  children,
}: {
  user: SessionUser | null;
  brand: { companyName: string; supportEmail: string };
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="topbar">
        <div className="wrap bar">
          <Link href="/" className="brand">
            <YellowCell />
            <span>{brand.companyName}</span>
          </Link>
          <nav className="nav" aria-label="Public">
            {SITE_LINKS.map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
          <div className="bar-actions">
            <ThemeToggle />
            {user ? (
              <>
                <Link className="btn btn-small btn-ink" href="/dashboard">Desk</Link>
                {user.role === "USER" ? null : <Link className="btn btn-small" href="/admin">Admin</Link>}
                <form action={logout}>
                  <button className="btn btn-small" type="submit">Sign out</button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login">Sign in</Link>
                <Link className="btn btn-small btn-ink" href="/register">Register</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main id="main" className="wrap page">{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <YellowCell label="Topic Pick mark, a stem grid with one yellow cell" />
            <p>TOPIC_PICK files a stored project title. It does not generate one.</p>
          </div>
          <div>
            <strong>Visit</strong>
            <Link href="/about">About</Link>
            <Link href="/features">Features</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <strong>Policies</strong>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/boundaries">Boundaries</Link>
            <Link href="/accessibility">Accessibility</Link>
            <Link href="/server-error">Server error</Link>
          </div>
          <div>
            <strong>{brand.supportEmail}</strong>
            <p>Imran Ahmed</p>
            <p><a href="mailto:me@imrandev.bd">me@imrandev.bd</a></p>
            <p><a href="https://github.com/imranbru99">github.com/imranbru99</a></p>
          </div>
        </div>
      </footer>
    </>
  );
}

const DESK_LINKS = [
  ["/dashboard", "Dashboard"],
  ["/pick", "Pick a topic"],
  ["/picks", "Picks"],
  ["/filed", "Filed"],
  ["/waiting", "Waiting"],
  ["/calendar", "Calendar"],
  ["/projects", "Catalog"],
  ["/guide", "Guide"],
  ["/export", "Export"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Settings"],
];

export function DeskShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="side">
        <Link href="/" className="brand">
          <YellowCell />
          <span>Topic Pick</span>
        </Link>
        <p className="side-user">{user.name}<br />{user.role}</p>
        <nav className="side-nav" aria-label="Desk">
          {DESK_LINKS.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
          {user.role === "USER" ? null : <Link href="/projects/new">Add a project</Link>}
          {user.role === "USER" ? null : <Link href="/admin">Admin</Link>}
        </nav>
        <ThemeToggle />
        <form action={logout}>
          <button className="btn btn-small" type="submit">Sign out</button>
        </form>
      </aside>
      <div>
        <main id="main" className="wrap page">{children}</main>
      </div>
    </div>
  );
}

const ADMIN_LINKS = [
  ["/admin", "Overview"],
  ["/admin/projects", "Projects"],
  ["/admin/picks", "Picks"],
  ["/admin/charts", "Charts"],
  ["/admin/users", "Users"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/jobs", "Jobs"],
  ["/admin/blog", "Journal"],
  ["/admin/contacts", "Messages"],
  ["/admin/notifications", "Notices"],
  ["/admin/settings", "Settings"],
  ["/admin/audit", "Audit"],
  ["/admin/testimonials", "Quotes"],
  ["/admin/pricing", "Pricing"],
  ["/admin/media", "Media"],
  ["/admin/export", "Export"],
];

export function AdminShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="side">
        <Link href="/admin" className="brand">
          <YellowCell />
          <span>Admin</span>
        </Link>
        <p className="side-user">{user.name}<br />{user.role}</p>
        <nav className="side-nav" aria-label="Admin">
          {ADMIN_LINKS.map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
          <Link href="/dashboard">Desk</Link>
          <Link href="/">Public site</Link>
        </nav>
        <ThemeToggle />
        <form action={logout}>
          <button className="btn btn-small" type="submit">Sign out</button>
        </form>
      </aside>
      <div>
        <main id="main" className="wrap page">{children}</main>
      </div>
    </div>
  );
}
