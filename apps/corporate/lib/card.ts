import { SITE } from "@siddh/config";

/**
 * The person behind the visiting card: the /ankur page and its downloadable
 * contact both read from here. The printed card's QR code points at
 * `/${slug}`, so do not rename that route once cards are in circulation.
 */
export const CARD = {
  slug: "ankur",
  firstName: "Ankur",
  lastName: "Gosar",
  name: "Ankur Gosar",
  title: "Founder",
  // Published on purpose, for the Call button and the saved contact.
  phone: "+919773776803",
  phoneDisplay: "+91 97737 76803",
  email: "ankur@siddhtech.ai",
  linkedin: "https://www.linkedin.com/in/ankurgosar",
  whatsapp: `https://wa.me/919773776803?text=${encodeURIComponent("Hi Ankur, I got your card and would like to connect.")}`,
  /** Path under public/. */
  photo: "/team/ankur-gosar.jpg",
  org: SITE.name,
  url: SITE.url,
} as const;
