import type { Locale } from "@/content/types";

/**
 * Canonical origin for canonicals, hreflang, sitemap and JSON-LD. The production deployment on
 * Vercel always uses https://webnova.ch, so a stray NEXT_PUBLIC_SITE_URL (for example a localhost
 * value copied from .env.local) can never leak into what Google sees. Previews and local builds
 * may override it with NEXT_PUBLIC_SITE_URL.
 */
const PRODUCTION_URL = "https://webnova.ch";
const siteUrl = (
  process.env.VERCEL_ENV === "production" ? PRODUCTION_URL : (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL)
).replace(/\/+$/, "");

// LinkedIn company page linkedin.com/company/webnova-solutions, live since 2026-10-09 (Ferhat). While true it appears
// next to Instagram everywhere below (site.social) and in the privacy policy; false hides it again in one go.
export const linkedinLive: boolean = true;

export interface SocialProfile {
  name: string;
  /** Icon name in src/components/icons.tsx. */
  icon: string;
  url: string;
}

export const site = {
  name: "Webnova",
  legalName: "webnova solutions F. Demir",
  uid: "CHE-439.891.660",
  // MWST-registered since 2026-11: Impressum, footer, JSON-LD, quote and invoice PDFs.
  vatNumber: "CHE-439.891.660 MWST",
  vatNumberFr: "CHE-439.891.660 TVA",
  url: siteUrl,
  email: "kontakt@webnova.ch",
  // WhatsApp only (Ferhat 2026-12-23: «ich habe da nur whatsapp, keine direkte nummer»). Never show it as a phone number or tel: link.
  whatsappNumber: "+41 32 543 80 96",
  whatsappHref: "https://wa.me/41325438096",
  address: {
    street: "Bettlachstrasse 45",
    zip: "2540",
    city: "Grenchen",
    canton: "SO",
    country: "CH",
  },
  geo: { lat: 47.19384, lng: 7.39933 }, // Bettlachstrasse 45 (swisstopo)
  // Social profiles in display order: footer, contact lists, thank-you page, e-mails, llms.txt and the sameAs list
  // for Google. No Facebook: Ferhat named Instagram and LinkedIn as his channels (2026-10-09).
  social: [
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/webnova.ch/" },
    ...(linkedinLive ? [{ name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/company/webnova-solutions/" }] : []),
  ] as SocialProfile[],
  // Google Business Profile and directory links. Empty until Ferhat sends them;
  // anything empty is simply not rendered (no placeholder text on the site).
  google: {
    maps: "https://maps.google.com/?cid=350473176621825350", // "In Google Maps öffnen" link of the business profile (maps.app.goo.gl/... or ?cid=...)
    review: "https://g.page/r/CUa92Et_Id0EEBM/review", // review short link from the profile (g.page/r/.../review)
  },
  // Own business entries in Swiss directories (found via Google 2026-12-23), output as sameAs in JSON-LD.
  directories: [
    "https://www.local.ch/de/d/grenchen/2540/webnova-solutions-f-demir-nKpRYEIJTnRn6ibrllJDPw",
    "https://search.ch/tel/grenchen/bettlachstrasse-45/webnova-solutions-f-demir",
    "https://www.moneyhouse.ch/de/company/webnova-solutions-f-demir-12512502461",
    "https://www.help.ch/firma/CHE-439.891.660/webnova-solutions-f-demir-grenchen",
  ] as string[],
  // Office hours as in the Google Business Profile (Ferhat, 2026-10-08). Sunday closed.
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
    { days: ["Saturday"], opens: "10:00", closes: "16:00" },
  ] as { days: Weekday[]; opens: string; closes: string }[],
};

// First words of a WhatsApp chat started on the site. Visitors do not face an empty box, and Ferhat sees at once
// that the message comes from the website. They can change or delete the text before sending.
const whatsappIntro: Record<Locale, string> = {
  de: "Grüezi, ich komme von webnova.ch und habe eine Frage: ",
  fr: "Bonjour, je viens du site webnova.ch et j'ai une question : ",
};

/** WhatsApp chat with Webnova, with the first words already typed (`text` replaces the default intro). */
export function whatsappLink(locale: Locale, text: string = whatsappIntro[locale]): string {
  return `${site.whatsappHref}?text=${encodeURIComponent(text)}`;
}

/** Short link to the Google review form for review requests to clients (redirect in next.config.ts). */
export const reviewLink = (locale: Locale) => `${PRODUCTION_URL}/${locale === "fr" ? "avis" : "bewertung"}`;

export type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

// References are shown again (Ferhat, 2026-10-08): GYAN, Dersut, AVA Catering and orderheld.
// Set to false to hide the pages, links and home showcase in one go.
export const showReferences: boolean = true;

// References only on request for now (Ferhat, 2026-10-08: "wir zeigen gerne auf Anfrage Referenzen"):
// the Referenzen page shows blurred previews without names or links, and the project pages are left out
// of the routes and sitemap and redirect to it (next.config.ts). Set to false to show the projects again.
// 2026-12-23 Ferhat: «Referenzen zeigen. und zwar alle.» Projects are public again with names and project pages.
export const referencesOnRequest: boolean = false;
