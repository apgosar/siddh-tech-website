import type { Metadata } from "next";
import { Container, SectionHeading, Button, Badge } from "@siddh/ui";
import { getProduct } from "@siddh/config";

const product = getProduct("swasthyaconnect");

export const metadata: Metadata = {
  alternates: { canonical: "/swasthyaconnect/pricing" },
  title: "Pricing",
  description: `${product.name} plans start at ₹700 a month, or ₹8,000 when billed annually. Every feature is included.`,
};

const MONTHLY_FEATURES = ["Every feature included, no add-ons", "Billed monthly"];

const ANNUAL_FEATURES = ["Every feature included, no add-ons", "Billed once a year", "Works out to about ₹667 a month"];

export default function PricingPage() {
  return (
    <Container className="flex flex-col gap-10 py-16 sm:py-20">
      <SectionHeading
        level={1}
        eyebrow="Investment"
        title="Simple, transparent pricing"
        lede="Plans start at ₹700 a month. Pay for a year at once and it comes to ₹8,000."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-4 rounded border border-rule bg-surface p-6">
          <Badge tone="neutral">Monthly plan</Badge>
          <div className="flex items-baseline gap-1">
            <span className="text-sm text-muted">Starting at</span>
            <span className="font-display text-4xl font-bold text-ink">₹700</span>
            <span className="text-sm text-muted">/ month</span>
          </div>
          <ul className="flex flex-col gap-2">
            {MONTHLY_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-ink-2">
                <span aria-hidden="true" className="mt-0.5 text-accent">
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <Button href="/swasthyaconnect/demo" variant="secondary" className="mt-auto w-fit">
            Book a walkthrough
          </Button>
        </div>

        <div className="flex flex-col gap-4 rounded border border-rule border-l-[3px] border-l-accent bg-surface p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Annual plan</Badge>
            <Badge tone="flag">Save ₹400</Badge>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="font-display text-4xl font-bold text-ink">₹8,000</span>
            <span className="text-sm text-muted">/ year</span>
          </div>
          <p className="text-sm text-ink-2">
            Paying monthly for a year comes to ₹8,400, so billing annually saves you ₹400.
          </p>
          <ul className="flex flex-col gap-2">
            {ANNUAL_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-ink-2">
                <span aria-hidden="true" className="mt-0.5 text-accent">
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <Button href="/swasthyaconnect/demo" className="mt-auto w-fit">
            Book a walkthrough
          </Button>
        </div>
      </div>

      <p className="max-w-measure text-sm text-muted">
        Pricing shown is for early clinic partners. Prices are in Indian rupees.
      </p>
    </Container>
  );
}
