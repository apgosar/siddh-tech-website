import { SITE } from "@siddh/config";

/**
 * The person behind the visiting card: the contact page and its downloadable
 * contact both read from here. The printed card's QR code points at
 * siddhtech.ai/ankur, which next.config.mjs forwards to `path`. Keep that
 * forward working for as long as cards are in circulation.
 */
export const CARD = {
  path: "/about/ankur",
  firstName: "Ankur",
  lastName: "Gosar",
  name: "Ankur Gosar",
  title: "Founder",
  /** City only, never a street address. */
  city: "Mumbai",
  // Published on purpose, for the Call button and the saved contact.
  phone: "+919773776803",
  phoneDisplay: "+91 97737 76803",
  email: "ankur@siddhtech.ai",
  linkedin: "https://www.linkedin.com/in/ankurgosar",
  /** Calendar booking page (Google Calendar or Calendly). The button shows only once this is set. */
  booking: "https://calendar.app.google/yh1M5JppS1qghDTk8" as string,
  bio: [
    "I spent 12+ years at Intel India in Design Automation, where the job was to find the pain points and automate them with technology. I am an electronics engineer with an M.Tech from NIT Surat.",
    "Now I run Siddh Tech Solutions as its solo founder and developer, building AI-powered software that automates routine work. I handle it end to end: product, engineering, deployment and customer conversations.",
  ],
  whatsapp: `https://wa.me/919773776803?text=${encodeURIComponent("Hi Ankur, I got your card and would like to connect.")}`,
  /** Path under public/. */
  photo: "/team/ankur-gosar.jpg",
  org: SITE.name,
  url: SITE.url,
} as const;
