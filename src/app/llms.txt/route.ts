import { guides } from "@/content/guides";
import { references } from "@/content/references";
import { careTiers, chf, currencyNote, domainNote, extrasNote, fromPrice, gbpPrice, packagePriceLabel, prices, websitePackages } from "@/content/pricing";
import { services } from "@/content/services";
import type { Locale } from "@/content/types";
import { hasRoute, href } from "@/lib/routes";
import { site } from "@/lib/site";

/*
 * /llms.txt (https://llmstxt.org/): a short Markdown overview of the site for language models such as
 * ChatGPT or Perplexity. Not an official standard (see the GEO guide), but it costs nothing and is built
 * from the same content as the pages, so it never goes stale.
 */
export const dynamic = "force-static";

const text: Record<Locale, { summary: string; about: string; services: string; projects: string; guides: string; company: string; pages: [string, string][] }> = {
  de: {
    summary:
      "Webdesign-Agentur für KMU in der ganzen Schweiz: Webseiten erstellen, erneuern und betreuen, dazu SEO, Onlineshops und Kassensysteme. Auf Deutsch und Französisch.",
    about: `${site.name} (${site.legalName}) erstellt Webseiten für Schweizer KMU. Ihr Ansprechpartner ist Ferhat Demir. Preise, einmalig: Design-Demo der Startseite ${prices.demo} (bei Auftrag angerechnet); ${websitePackages.map((p) => `${p.name.de} ${packagePriceLabel("de", p)}`).join(", ")} (Onlineshops, Web-Apps, mehr als 10 Seiten oder drei und mehr Sprachen). ${extrasNote.de} Hosting freiwillig und monatlich kündbar: ${careTiers.map((c) => `${c.name.de} ${chf(c.price)}`).join(", ")} pro Monat. Google-Unternehmensprofil einmalig ${fromPrice("de", gbpPrice.setup)}, Betreuung ${chf(gbpPrice.monthly)} pro Monat (im Rundum enthalten). ${domainNote.de} ${currencyNote.de} Die genaue Offerte folgt nach einem kostenlosen Erstgespräch.`,
    services: "Leistungen",
    projects: "Projekte (alle live)",
    guides: "Ratgeber",
    company: "Unternehmen",
    pages: [
      ["pricing", "Preise"],
      ["references", "Referenzen"],
      ["about", "Über uns"],
      ["contact", "Kontakt"],
      ["request", "Projekt anfragen"],
      ["page:website-check", "Kostenloser Website-Check"],
    ],
  },
  fr: {
    summary:
      "Agence web pour les PME de toute la Suisse : création, refonte et maintenance de sites internet, ainsi que SEO, boutiques en ligne et systèmes de caisse. En français et en allemand.",
    about: `${site.name} (${site.legalName}) crée des sites internet pour les PME suisses. Votre interlocuteur est Ferhat Demir. Tarifs, paiement unique : démo design de la page d'accueil ${prices.demo} (déduite à la commande) ; ${websitePackages.map((p) => `${p.name.fr} ${packagePriceLabel("fr", p)}`).join(", ")} (boutiques en ligne, applications web, plus de 10 pages ou trois langues et plus). ${extrasNote.fr} Hébergement facultatif et résiliable chaque mois : ${careTiers.map((c) => `${c.name.fr} ${chf(c.price)}`).join(", ")} par mois. Fiche Google Business Profile ${fromPrice("fr", gbpPrice.setup)} en paiement unique, suivi ${chf(gbpPrice.monthly)} par mois (compris dans Tout compris). ${domainNote.fr} ${currencyNote.fr} Le devis exact suit un premier entretien gratuit.`,
    services: "Prestations",
    projects: "Projets (tous en ligne)",
    guides: "Conseils",
    company: "Entreprise",
    pages: [
      ["pricing", "Tarifs"],
      ["references", "Références"],
      ["about", "À propos"],
      ["contact", "Contact"],
      ["request", "Demander un projet"],
      ["page:website-check", "Analyse de site gratuite"],
    ],
  },
};

const link = (label: string, path: string, note?: string) => `- [${label}](${site.url}${path})${note ? `: ${note}` : ""}`;

function section(locale: Locale) {
  const t = text[locale];
  const suffix = locale === "fr" ? " (français)" : "";
  return [
    `## ${t.services}${suffix}`,
    "",
    ...services.map((s) => link(s.content[locale].navLabel, href(locale, `service:${s.key}`), s.content[locale].lead)),
    "",
    `## ${t.projects}${suffix}`,
    "",
    ...references
      .filter((r) => hasRoute(`reference:${r.key}`))
      .map((r) => {
        const c = r.content[locale];
        return link(`${r.name} (${[c.industry, c.place].filter(Boolean).join(", ")})`, href(locale, `reference:${r.key}`), c.summary);
      }),
    "",
    `## ${t.guides}${suffix}`,
    "",
    ...guides.map((g) => link(g.content[locale].h1, href(locale, `guide:${g.key}`), g.content[locale].meta.description)),
    "",
    `## ${t.company}${suffix}`,
    "",
    ...t.pages.filter(([id]) => hasRoute(id)).map(([id, label]) => link(label, href(locale, id))),
  ];
}

export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${text.de.summary}`,
    "",
    text.de.about,
    "",
    `- E-Mail: ${site.email}`,
    `- WhatsApp (keine Anrufe): ${site.whatsappHref}`,
    `- Adresse: ${site.address.street}, ${site.address.zip} ${site.address.city}, Schweiz`,
    ...site.social.map((s) => `- ${s.name}: ${s.url}`),
    "",
    `${text.fr.summary} ${text.fr.about}`,
    "",
    ...section("de"),
    "",
    ...section("fr"),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
