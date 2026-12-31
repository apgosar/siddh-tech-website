import type { Metadata } from "next";
import { Container, SectionHeading, Callout } from "@siddh/ui";
import { ROLES } from "../../lib/roles";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Siddh Tech Solutions in Mumbai. Build software that live customers use every day.",
};

export default function CareersPage() {
  return (
    <Container className="flex flex-col gap-10 py-16 sm:py-20">
      <SectionHeading
        level={1}
        eyebrow="Careers"
        title="Work on software that runs real operations"
        lede="We're a small team building two live products with real customers. If that's interesting, come and build with us."
      />
      {ROLES.length > 0 && ROLES.every((role) => role.filled) && (
        <Callout eyebrow="No open positions right now">Come back later to this page to check for more positions.</Callout>
      )}
      {ROLES.length === 0 ? (
        <Callout eyebrow="No open roles right now">
          Nothing posted at the moment. <a href="/contact" className="underline">Write to us</a> if you&rsquo;d like to talk anyway.
        </Callout>
      ) : (
        <ul className="flex flex-col divide-y divide-rule border-y border-rule">
          {ROLES.map((role) => (
            <li key={role.slug}>
              <a href={`/careers/${role.slug}`} className="group flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <span className="flex flex-col gap-1">
                  <span className="font-display text-lg font-semibold text-ink group-hover:text-accent">{role.title}</span>
                  <span className="text-sm text-muted">
                    {role.location.display} · Hybrid · {role.pay.display}
                  </span>
                </span>
                <span className="font-mono text-sm font-medium text-accent">
                  {role.filled ? "Position filled · View role →" : "View and apply →"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
