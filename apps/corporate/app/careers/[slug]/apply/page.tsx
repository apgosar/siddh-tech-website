import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Container, SectionHeading } from "@siddh/ui";
import { ROLES, findRole } from "../../../../lib/roles";
import { ApplyForm } from "./ApplyForm";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ROLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = findRole((await params).slug);
  // The form itself is not worth listing in search; the job page is.
  return { title: role ? `Apply: ${role.title}` : "Apply", robots: { index: false, follow: true } };
}

export default async function ApplyPage({ params }: Props) {
  const role = findRole((await params).slug);
  if (!role) notFound();
  // Old links to the form land on the job page, which says the position is filled.
  if (role.filled) redirect(`/careers/${role.slug}`);

  return (
    <Container className="flex flex-col gap-8 py-16 sm:py-20">
      <a href={`/careers/${role.slug}`} className="w-fit font-mono text-sm text-accent hover:underline">
        ← Back to the job description
      </a>
      <SectionHeading level={1} eyebrow="Apply" title={role.title} lede={`${role.location.display} · ${role.pay.display}`} />
      <ApplyForm role={role.slug} />
    </Container>
  );
}
