import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, SectionHeading, Button, Callout } from "@siddh/ui";
import { SITE } from "@siddh/config";
import { ORG_ID, graph, jsonLdString } from "../../../lib/seo";
import { FILLED_MESSAGE, ROLES, findRole, type Role } from "../../../lib/roles";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ROLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = findRole((await params).slug);
  if (!role) return {};
  return {
    title: `${role.title}, ${role.location.display}`,
    description: `${role.filled ? "Position filled. " : ""}${role.title} at ${SITE.name} in ${role.location.display}. ${role.pay.display}, ${role.duration}.`,
  };
}

const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

/** schema.org JobPosting, so the role can appear in Google's job results. */
function jobPosting(role: Role) {
  return {
    "@type": "JobPosting",
    title: role.title,
    description: `<p>${role.summary}</p><h3>What you'll work on</h3>${list(role.work.items)}<h3>Must have</h3>${list(role.lookingFor.must)}<h3>Nice to have</h3>${list(role.lookingFor.nice)}<h3>What you get</h3>${list(role.benefits)}`,
    datePosted: role.posted,
    employmentType: role.employmentType,
    hiringOrganization: { "@type": "Organization", "@id": ORG_ID, name: SITE.name, sameAs: SITE.url },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: role.location.locality,
        addressRegion: role.location.region,
        addressCountry: role.location.country,
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value: { "@type": "QuantitativeValue", minValue: role.pay.min, maxValue: role.pay.max, unitText: role.pay.unit },
    },
    directApply: true,
    url: `${SITE.url}/careers/${role.slug}`,
  };
}

const H2 = "font-display text-xl font-semibold text-ink";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className={H2}>{title}</h2>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function RolePage({ params }: Props) {
  const role = findRole((await params).slug);
  if (!role) notFound();
  const applyHref = `/careers/${role.slug}/apply`;

  return (
    <Container className="flex flex-col gap-10 py-16 sm:py-20">
      {/* A filled role must not be advertised to job search engines. */}
      {!role.filled && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(graph(jobPosting(role))) }} />
      )}

      <div className="flex flex-col gap-6">
        <a href="/careers" className="w-fit font-mono text-sm text-accent hover:underline">
          ← All roles
        </a>
        <SectionHeading level={1} eyebrow="Careers · Internship" title={role.title} lede={role.summary} />
        <dl className="grid max-w-measure gap-3 sm:grid-cols-2">
          {[
            ["Type", `Internship, ${role.workMode.charAt(0).toLowerCase()}${role.workMode.slice(1)}`],
            ["Stipend", role.pay.display],
            ["Location", role.location.display],
            ["Duration", role.duration],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-0.5 rounded border border-rule bg-surface p-3">
              <dt className="font-mono text-xs uppercase tracking-wide text-muted">{label}</dt>
              <dd className="text-sm text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        {role.filled ? (
          <Callout eyebrow="Position filled">{FILLED_MESSAGE}</Callout>
        ) : (
          <Button href={applyHref} className="w-fit">
            Apply for this role
          </Button>
        )}
      </div>

      <div className="flex max-w-measure flex-col gap-10 leading-relaxed text-ink-2">
        <Section title="About SiddhTech.ai">
          <p>{role.about.intro}</p>
          <ul className="flex list-disc flex-col gap-1.5 pl-5">
            {role.about.products.map((p) => (
              <li key={p.name}>
                <strong className="text-ink">{p.name}:</strong> {p.text}
              </li>
            ))}
          </ul>
          <p>{role.about.closing}</p>
        </Section>

        <Section title="What you'll work on">
          <p>{role.work.intro}</p>
          <Bullets items={role.work.items} />
        </Section>

        <Section title="What we're looking for">
          <p>{role.lookingFor.intro}</p>
          <h3 className="font-display font-semibold text-ink">Must have</h3>
          <Bullets items={role.lookingFor.must} />
          <h3 className="font-display font-semibold text-ink">Nice to have</h3>
          <Bullets items={role.lookingFor.nice} />
        </Section>

        <Section title="What you get">
          <Bullets items={role.benefits} />
        </Section>

        <Section title="Logistics">
          <div className="overflow-hidden rounded border border-rule">
            <table className="w-full border-collapse text-left text-sm">
              <tbody>
                {role.logistics.map(([item, detail]) => (
                  <tr key={item} className="border-t border-rule align-top first:border-t-0">
                    <th scope="row" className="w-36 bg-surface p-3 font-display font-semibold text-ink">
                      {item}
                    </th>
                    <td className="p-3">{detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {!role.filled && (
          <Section title="How to apply">
            <p>
              Apply online with your resume, your LinkedIn and GitHub profiles, a live project or portfolio if you have one,
              and two or three lines on a problem you solved.
            </p>
            <h3 className="font-display font-semibold text-ink">Our process</h3>
            <ol className="flex list-decimal flex-col gap-1.5 pl-5">
              {role.process.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p>{role.closing}</p>
            <Button href={applyHref} className="mt-2 w-fit">
              Apply for this role
            </Button>
          </Section>
        )}
      </div>
    </Container>
  );
}
