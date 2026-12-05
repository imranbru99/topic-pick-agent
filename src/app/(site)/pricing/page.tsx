import type { Metadata } from "next";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Topic Pick plans on this install. There is no checkout.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <PageIntro
        kicker="This install"
        title="Plans without a checkout."
        lede="Prices on this page are labels for the school desk. Topic Pick does not take a card, send an invoice, or open a payment session."
      />
      <div className="cards">
        {plans.map((plan) => (
          <article className="card" key={plan.id}>
            <h2>{plan.name}</h2>
            <p><strong>{plan.price}</strong> {plan.period}</p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
