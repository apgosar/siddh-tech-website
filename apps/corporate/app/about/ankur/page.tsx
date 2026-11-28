import type { Metadata } from "next";
import { Container, Button } from "@siddh/ui";
import { SITE, getProduct, getProductHref } from "@siddh/config";
import { CARD } from "../../../lib/card";
import { ShareButton } from "./ShareButton";

// The page the visiting card's QR code opens. It shows a personal phone number,
// so it is kept out of search results and out of the sitemap.
export const metadata: Metadata = {
  title: CARD.name,
  description: `${CARD.name}, ${CARD.title}, ${CARD.org}. Save the contact, call, message on WhatsApp or connect on LinkedIn.`,
  robots: { index: false, follow: true },
};

const PRODUCT_CARDS = [
  { product: getProduct("neev"), line: "Construction management for real estate developers." },
  { product: getProduct("swasthyaconnect"), line: "Practice management for clinics." },
];

const ICONS = {
  save: "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 8v6M22 11h-6",
  call: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  whatsapp: "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5ZM9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.6-2.2-1.1-1 1c-1.4-.5-2.6-1.7-3.1-3.1l1-1-1.1-2.2L9 8.5Z",
  linkedin: "M4 9h3v11H4zM5.5 6.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM10 9h3v1.6c.6-1 1.9-1.9 3.6-1.9 2.7 0 3.4 1.8 3.4 4.4V20h-3v-6c0-1.4-.3-2.5-1.8-2.5S13 12.6 13 14v6h-3Z",
  book: "M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z",
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ACTION = "w-full py-3.5";
const HEADING = "font-display text-xl font-semibold text-ink";

export default function ContactCardPage() {
  return (
    <Container className="flex justify-center py-5 sm:py-16">
      <div className="relative flex w-full max-w-md flex-col gap-10">
        <ShareButton url={`${SITE.url}${CARD.path}`} title={`${CARD.name}, ${CARD.org}`} />

        <div className="flex flex-col items-center gap-5 text-center">
          <div className="flex flex-col items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CARD.photo}
              width={600}
              height={600}
              alt={`${CARD.name}, ${CARD.title} of ${CARD.org}`}
              className="h-28 w-28 rounded-full sm:h-36 sm:w-36 border border-rule object-cover"
            />
            <div className="flex flex-col gap-1">
              <h1 className="font-display text-3xl font-bold tracking-tight text-ink">{CARD.name}</h1>
              <p className="text-ink-2">
                {CARD.title}, {CARD.org}
              </p>
              <p className="text-sm text-ink-2">Based in {CARD.city}</p>
              <p className="text-sm text-muted">{SITE.tagline}</p>
            </div>
          </div>

          <div className="grid w-full gap-3">
            <Button href={`${CARD.path}/contact.vcf`} className={ACTION}>
              <Icon d={ICONS.save} />
              Add to contacts
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button href={`tel:${CARD.phone}`} variant="secondary" className={ACTION}>
                <Icon d={ICONS.call} />
                Call
              </Button>
              <Button href={CARD.whatsapp} rel="noopener" variant="secondary" className={ACTION}>
                <Icon d={ICONS.whatsapp} />
                WhatsApp
              </Button>
            </div>
            <Button href={CARD.linkedin} rel="noopener" variant="secondary" className={ACTION}>
              <Icon d={ICONS.linkedin} />
              LinkedIn
            </Button>
            {CARD.booking ? (
              <Button href={CARD.booking} rel="noopener" variant="secondary" className={ACTION}>
                <Icon d={ICONS.book} />
                Book a meeting
              </Button>
            ) : null}
          </div>
        </div>

        <section className="flex flex-col gap-3 border-t border-rule pt-8">
          <h2 className={HEADING}>About me</h2>
          {CARD.bio.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-ink-2">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="flex flex-col items-start gap-3 rounded border border-rule bg-surface p-5">
          <h2 className={HEADING}>What can I automate for you?</h2>
          <p className="text-ink-2">
            If your team does the same work again and again, in any industry, tell me about it. I would like to hear where
            the time goes.
          </p>
          <Button href="/contact?topic=general">Tell me about your work</Button>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className={HEADING}>What I am building</h2>
          <ul className="flex flex-col gap-3">
            {PRODUCT_CARDS.map(({ product, line }) => (
              <li key={product.id}>
                <a
                  href={getProductHref(product)}
                  className="flex flex-col gap-1 rounded border border-rule bg-surface p-5 transition-colors hover:border-accent"
                >
                  <span className="font-display font-semibold text-ink">{product.name} →</span>
                  <span className="text-sm text-ink-2">{line}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <dl className="flex flex-col items-center gap-3 border-t border-rule pt-8 text-center text-sm">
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
