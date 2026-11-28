import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE } from "@siddh/config";
import { CARD } from "../../../../lib/card";

// Built once at build time, photo included.
export const dynamic = "force-static";

/** vCard text values treat backslash, comma, semicolon and newline as syntax. */
const text = (value: string) => value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** Lines longer than 75 characters continue on the next line after one space. */
const fold = (line: string) => (line.match(/.{1,74}/g) ?? [line]).join("\r\n ");

export async function GET() {
  const photo = await readFile(path.join(process.cwd(), "public", CARD.photo));

  // Version 3.0: the one both iOS and Android contacts import reliably, photo included.
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${text(CARD.lastName)};${text(CARD.firstName)};;;`,
    `FN:${text(CARD.name)}`,
    `ORG:${text(CARD.org)}`,
    `TITLE:${text(CARD.title)}`,
    `TEL;TYPE=CELL,VOICE:${CARD.phone}`,
    `EMAIL;TYPE=INTERNET,WORK:${CARD.email}`,
    `item1.URL:${CARD.url}`,
    "item1.X-ABLabel:Website",
    `item2.URL:${CARD.linkedin}`,
    "item2.X-ABLabel:LinkedIn",
    `NOTE:${text(SITE.tagline)}`,
    `PHOTO;ENCODING=b;TYPE=JPEG:${photo.toString("base64")}`,
    "END:VCARD",
  ];

  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      // No filename on purpose: naming the file nudges iPhone browsers to save it
      // as a download instead of opening the contact with its save options.
      "Content-Disposition": "inline",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
}
