import { SiteShell } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [user, brand] = await Promise.all([getSessionUser(), publicBrand()]);
  return (
    <SiteShell user={user} brand={brand}>
      {children}
    </SiteShell>
  );
}
