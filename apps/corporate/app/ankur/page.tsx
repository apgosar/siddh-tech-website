import type { Metadata } from "next";
import { Container, Button } from "@siddh/ui";
import { SITE } from "@siddh/config";
import { CARD } from "../../lib/card";

// The page the visiting card's QR code opens. It shows a personal phone number,
// so it is kept out of search results and out of the sitemap.
export const metadata: Metadata = {
  title: CARD.name,
  description: `${CARD.name}, ${CARD.title}, ${CARD.org}. Call, message on WhatsApp, connect on LinkedIn or save the contact.`,
  robots: { index: false, follow: true },
};

const ICONS = {
  save: "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 8v6M22 11h-6",
  call: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  whatsapp: "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5ZM9 8.500c0 3.600 2.900 6.500 6.500 6.500l1-1.600-2.200-1.100-1 1c-1.400-.5-2.600-1.700-3.100-3.100l1-1-1.100-2.200L9 8.500Z",
  linkedin: "M4 9h3v11H4zM5.500 6.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3ZM10 9h3v1.600c.6-1 1.9-1.9 3.600-1.9 2.700 0 3.400 1.8 3.400 4.4V20h-3v-6c0-1.4-.3-2.500-1.800-2.500S13 12.600 13 14v6h-3Z",
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ACTION = "w-full py-3.5 text-base";

export default function ContactCardPage() {
  return (
    <Container className="flex justify-center py-8 sm:py-16">
      <div className="flex w-full max-w-sm flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CARD.photo}
            width={600}
            height={600}
            alt={`${CARD.name}, ${CARD.title} of ${CARD.org}`}
            className="h-36 w-36 rounded-full border border-rule object-cover"
          />
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink">{CARD.name}</h1>
            <p className="text-ink-2">
              {CARD.title}, {CARD.org}
            </p>
            <p className="text-sm text-muted">{SITE.tagline}</p>
          </div>
        </div>

        <div className="grid w-full gap-3">
          <Button href={`/${CARD.slug}/contact.vcf`} className={ACTION}>
            <Icon d={ICONS.save} />
            Add to contacts
          </Button>
          <Button href={`tel:${CARD.phone}`} variant="secondary" className={ACTION}>
            <Icon d={ICONS.call} />
            Call
          </Button>
          <Button href={CARD.whatsapp} rel="noopener" variant="secondary" className={ACTION}>
            <Icon d={ICONS.whatsapp} />
            WhatsApp
          </Button>
          <Button href={CARD.linkedin} rel="noopener" variant="secondary" className={ACTION}>
            <Icon d={ICONS.linkedin} />
            LinkedIn
          </Button>
        </div>

        <dl className="flex w-full flex-col gap-3 border-t border-rule pt-5 text-sm">
          <div className="flex flex-col">
            <dt className="text-muted">Phone</dt>
            <dd className="text-ink">{CARD.phoneDisplay}</dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-muted">Email</dt>
            <dd>
              <a href={`mailto:${CARD.email}`} className="text-accent underline-offset-4 hover:underline">
                {CARD.email}
              </a>
            </dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-muted">Website</dt>
            <dd>
              <a href="/" className="text-accent underline-offset-4 hover:underline">
                {SITE.domain}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </Container>
  );
}
