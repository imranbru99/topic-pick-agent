import type { Metadata } from "next";
import { Literata, Outfit } from "next/font/google";
import { connection } from "next/server";
import Script from "next/script";
import { publicBrand } from "@/lib/settings";
import "./globals.css";

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const display = Literata({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-literata",
  display: "swap",
});

const description =
  "Topic Pick stores a topic word and a project title. When a learner picks a topic, TOPIC_PICK files that stored title. It does not generate a new one.";

export async function generateMetadata(): Promise<Metadata> {
  let company = "Topic Pick";
  try {
    company = (await publicBrand()).companyName;
  } catch {
    company = "Topic Pick";
  }
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: `${company} · The stored title, filed`, template: `%s · ${company}` },
    description,
    applicationName: company,
    openGraph: { type: "website", siteName: company, title: company, description },
    twitter: { card: "summary", title: company, description },
    robots: { index: true, follow: true },
  };
}

const themeBoot = `(function(){try{var k="topicpick-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t="light";}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await connection();
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} data-theme="light" suppressHydrationWarning>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
