import Image from "next/image";
import Link from "next/link";
import { cities } from "@/content/cities";
import {
  careTiers,
  chf,
  currencyNote,
  fromPrice,
  gbpPrice,
  hostingFrom,
  kmuPages,
  packagePrice,
  packagePriceLabel,
  websitePackages,
} from "@/content/pricing";
import type { Locale } from "@/content/types";
import { getDict } from "@/i18n/dict";
import { photo } from "@/lib/photos";
import { hasRoute, href } from "@/lib/routes";
import { site, whatsappLink } from "@/lib/site";
import { ContactList } from "../editorial";
import { Icon } from "../icons";
import { LeadForm } from "../lead-form";

const month = { de: "pro Monat", fr: "par mois" };

/* ------------------------------------------------------------------ Leistungen */

const services = {
  de: {
    eyebrow: "Leistungen",
    title: "Was Webnova für Ihr Unternehmen macht.",
    lead: "Im Zentrum steht Ihre Webseite. Alles andere kommt dazu, wenn es Ihnen Anfragen bringt.",
    rows: [
      { id: "service:webdesign", t: "Neue Webseite", x: "Konzept, Texte, Design und Programmierung aus einer Hand, für Computer und Handy.", p: () => fromPrice("de", packagePrice("starter")) },
      { id: "service:website-redesign", t: "Website-Relaunch", x: "Ihre bestehende Seite modern und schnell, alte Adressen werden sauber weitergeleitet.", p: () => fromPrice("de", packagePrice("starter")) },
      { id: "service:onlineshop", t: "Onlineshop", x: "Verkaufen mit TWINT, Karte und Versand, individuell offeriert.", p: () => fromPrice("de", packagePrice("individuell")) },
      { id: "service:seo", t: "SEO und KI-Suche", x: "Damit Google, ChatGPT und andere KI-Suchen Ihr Angebot finden und richtig wiedergeben.", p: () => `${chf(careTiers.find((x) => x.id === "seo")!.price)} ${month.de}` },
      { id: "service:google-profil", t: "Google-Unternehmensprofil", x: "Einrichten und pflegen, damit Sie in Google Maps erscheinen.", p: () => fromPrice("de", gbpPrice.setup) },
      { id: "service:wartung", t: "Hosting und Betreuung", x: "SSL, tägliche Backups, Updates und kleine Änderungen.", p: () => `${fromPrice("de", hostingFrom)} ${month.de}` },
    ],
    all: "Alle Leistungen",
  },
  fr: {
    eyebrow: "Services",
    title: "Ce que Webnova fait pour votre entreprise.",
    lead: "Votre site est au centre. Le reste s'ajoute quand cela vous apporte des demandes.",
    rows: [
      { id: "service:webdesign", t: "Nouveau site", x: "Concept, textes, design et programmation d'une seule main, pour ordinateur et mobile.", p: () => fromPrice("fr", packagePrice("starter")) },
      { id: "service:website-redesign", t: "Refonte de site", x: "Votre site actuel moderne et rapide, les anciennes adresses proprement redirigées.", p: () => fromPrice("fr", packagePrice("starter")) },
      { id: "service:onlineshop", t: "Boutique en ligne", x: "Vendre avec TWINT, carte et livraison, sur devis.", p: () => fromPrice("fr", packagePrice("individuell")) },
      { id: "service:seo", t: "SEO et recherche IA", x: "Pour que Google, ChatGPT et les autres recherches IA trouvent votre offre et la présentent correctement.", p: () => `${chf(careTiers.find((x) => x.id === "seo")!.price)} ${month.fr}` },
      { id: "service:google-profil", t: "Fiche Google Business", x: "Mise en place et suivi, pour apparaître dans Google Maps.", p: () => fromPrice("fr", gbpPrice.setup) },
      { id: "service:wartung", t: "Hébergement et suivi", x: "SSL, sauvegardes quotidiennes, mises à jour et petites modifications.", p: () => `${fromPrice("fr", hostingFrom)} ${month.fr}` },
    ],
    all: "Tous les services",
  },
};

/** Services as a numbered index on hairlines: title, one line, starting price. No cards, no icon boxes. */
export function ServicesIndex({ locale, id }: { locale: Locale; id?: string }) {
  const c = services[locale];
  const rows = c.rows.filter((r) => hasRoute(r.id));
  return (
    <section id={id} aria-labelledby="services-title" className="section-y scroll-mt-20 bg-bg-2">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow mb-5">{c.eyebrow}</p>
            <h2 id="services-title" className="h-display text-[clamp(2.1rem,3.6vw,3.2rem)]">
              {c.title}
            </h2>
            <p className="lead mt-6">{c.lead}</p>
            {hasRoute("services") && (
              <Link href={href(locale, "services")} className="link-arrow group mt-8">
                {c.all}
                <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>
        <ol className="border-t border-ink/15 lg:col-span-8">
          {rows.map((r, i) => (
            <li key={r.id} className="border-b border-ink/15">
              <Link
                href={href(locale, r.id)}
                className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 py-7 transition-colors sm:grid-cols-[3rem_1fr_auto] md:py-9"
              >
                <span className="font-display text-[14px] tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-[clamp(1.45rem,2.6vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.02em] transition-colors group-hover:text-bright">
                    {r.t}
                  </span>
                  <span className="mt-2 block max-w-[34rem] text-[15.5px] leading-relaxed text-ink-soft">{r.x}</span>
                  <span className="mt-3 block text-[14.5px] font-medium text-accent sm:hidden">{r.p()}</span>
                </span>
                <span className="flex items-center gap-5 self-center">
                  <span className="hidden whitespace-nowrap text-[15px] font-medium text-accent sm:inline">{r.p()}</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-inset ring-ink/15 transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:ring-accent">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Preise */

const priceCopy = {
  de: {
    eyebrow: "Preise",
    title: "Was kostet eine Webseite für ein KMU in der Schweiz?",
    answer: (p: { starter: string; kmu: string; pro: string; ind: string; host: string }) =>
      `Bei Webnova kostet eine Webseite für ein Schweizer KMU einmalig ab ${p.starter} für einen Onepager, ab ${p.kmu} für bis zu ${kmuPages} Seiten und ab ${p.pro} für bis zu 10 Seiten. Onlineshops und grössere Projekte beginnen bei ${p.ind}. Hosting mit SSL, Backups und Updates kostet ab ${p.host} pro Monat. Den genauen Preis erhalten Sie nach dem kostenlosen Erstgespräch in einer schriftlichen Offerte.`,
    all: "Alle Preise und Leistungen",
  },
  fr: {
    eyebrow: "Tarifs",
    title: "Combien coûte un site internet pour une PME en Suisse ?",
    answer: (p: { starter: string; kmu: string; pro: string; ind: string; host: string }) =>
      `Chez Webnova, un site pour une PME suisse coûte en paiement unique dès ${p.starter} pour un site d'une page, dès ${p.kmu} jusqu'à ${kmuPages} pages et dès ${p.pro} jusqu'à 10 pages. Les boutiques en ligne et les projets plus grands commencent à ${p.ind}. L'hébergement avec SSL, sauvegardes et mises à jour coûte dès ${p.host} par mois. Vous recevez le prix exact dans un devis écrit après le premier entretien gratuit.`,
    all: "Tous les tarifs et services",
  },
};

/** The cost question answered in one quotable paragraph, then the four packages as a typographic table. */
export function PriceAnswer({ locale }: { locale: Locale }) {
  const c = priceCopy[locale];
  const p = {
    starter: chf(packagePrice("starter")),
    kmu: chf(packagePrice("kmu")),
    pro: chf(packagePrice("professional")),
    ind: chf(packagePrice("individuell")),
    host: chf(hostingFrom),
  };
  return (
    <section aria-labelledby="price-title" className="stage-accent bg-noise section-y text-white">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow-light mb-5">{c.eyebrow}</p>
            <h2 id="price-title" className="h-display text-balance">
              {c.title}
            </h2>
          </div>
          <p className="text-[17px] leading-relaxed text-white/80 lg:col-span-5 lg:pt-12 md:text-[18px]">{c.answer(p)}</p>
        </div>
        <ol className="mt-16 grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-4">
          {websitePackages.map((pkg) => (
            <li key={pkg.id} className="border-b border-white/20 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <p className="text-[14px] font-medium text-accent-light">{pkg.name[locale]}</p>
              <p className="mt-3 whitespace-nowrap font-display text-[clamp(1.75rem,2.5vw,2.25rem)] font-semibold tracking-[-0.025em]">{packagePriceLabel(locale, pkg)}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{pkg.forWhom[locale]}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <p className="text-[14px] text-white/60">{currencyNote[locale]}</p>
          {hasRoute("pricing") && (
            <Link href={href(locale, "pricing")} className="group inline-flex items-center gap-2 text-[15px] font-semibold text-white hover:text-accent-light">
              {c.all}
              <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Ablauf */

const processCopy = {
  de: { eyebrow: "Ablauf", title: "Vom ersten Gespräch bis Ihre Seite Anfragen bringt.", lead: "Fünf Schritte, eine Ansprechperson. Sie entscheiden bei jedem Schritt." },
  fr: { eyebrow: "Méthode", title: "Du premier entretien jusqu'aux premières demandes.", lead: "Cinq étapes, un seul interlocuteur. Vous décidez à chaque étape." },
};

export function ProcessLine({ locale, id }: { locale: Locale; id?: string }) {
  const d = getDict(locale);
  const c = processCopy[locale];
  return (
    <section id={id} aria-labelledby="process-title" className="section-y scroll-mt-20">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">{c.eyebrow}</p>
            <h2 id="process-title" className="h-display">
              {c.title}
            </h2>
          </div>
          <p className="lead lg:col-span-5 lg:pb-2">{c.lead}</p>
        </div>
        <ol className="mt-16 grid gap-0 md:grid-cols-5">
          {d.home.process.map((s, i) => (
            <li key={s.title} className="reveal relative border-t-2 border-line pb-8 pt-6 md:pr-6">
              <span aria-hidden="true" className="absolute -top-[2px] left-0 h-[2px] w-12 bg-accent" />
              <span className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.03em] text-accent/20">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-[19px] font-semibold leading-[1.3]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Ansprechpartner */

const personCopy = {
  de: {
    eyebrow: "Ihr Ansprechpartner",
    quote: "Sie sprechen vom ersten Anruf bis nach dem Launch mit mir. Keine Projektteams, keine Weiterleitung.",
    name: "Ferhat Demir",
    role: "Webnova, Grenchen",
    text: "Ich plane, gestalte und programmiere Webseiten für Schweizer KMU, auf Deutsch und Französisch. Webnova arbeitet ohne Baukasten-Vorlagen: Jede Seite wird für das Unternehmen gebaut, das sie braucht.",
    more: "Mehr über Webnova",
  },
  fr: {
    eyebrow: "Votre interlocuteur",
    quote: "Du premier appel jusqu'après la mise en ligne, vous parlez avec moi. Pas d'équipe de projet, pas de transfert.",
    name: "Ferhat Demir",
    role: "Webnova, Granges",
    text: "Je conçois, mets en page et programme des sites pour les PME suisses, en français et en allemand. Webnova travaille sans modèles de constructeur : chaque site est construit pour l'entreprise qui en a besoin.",
    more: "En savoir plus sur Webnova",
  },
};

export function PersonSection({ locale, id }: { locale: Locale; id?: string }) {
  const c = personCopy[locale];
  const p = photo("founder", locale);
  return (
    <section id={id} aria-labelledby="person-title" className="section-y scroll-mt-20 bg-bg-2">
      <div className="container-x grid items-center gap-12 md:grid-cols-12 lg:gap-16">
        <figure className="relative mx-auto w-full max-w-[400px] md:col-span-5">
          <div aria-hidden="true" className="stage-accent absolute -bottom-4 -right-4 h-3/5 w-3/5 rounded-[1.25rem]" />
          {p && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-bg-2 shadow-[0_30px_60px_-30px_rgb(27_45_62/0.45)]">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 400px, 90vw" className="object-cover object-top" />
            </div>
          )}
        </figure>
        <div className="md:col-span-7">
          <p className="eyebrow mb-6">{c.eyebrow}</p>
          <blockquote id="person-title" className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-[1.25] tracking-[-0.02em] text-balance">
            «{c.quote}»
          </blockquote>
          <p className="mt-6 text-[15px]">
            <span className="font-semibold text-ink">{c.name}</span>
            <span className="text-muted"> · {c.role}</span>
          </p>
          <p className="mt-8 max-w-[36rem] text-[16.5px] leading-relaxed text-ink-soft">{c.text}</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-medium">
            <a href={site.phoneHref} className="inline-flex items-center gap-2 text-accent hover:text-bright">
              <Icon name="phone" className="h-4 w-4" /> {site.phone}
            </a>
            <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-bright">
              <Icon name="chat" className="h-4 w-4" /> WhatsApp
            </a>
            {hasRoute("about") && (
              <Link href={href(locale, "about")} className="inline-flex items-center gap-2 text-accent hover:text-bright">
                {c.more} <Icon name="arrow" className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Kontakt */

const contactCopy = {
  de: {
    eyebrow: "Kontakt",
    title: "Erzählen Sie uns von Ihrem Projekt.",
    lead: "Formular, WhatsApp oder Telefon: Ferhat Demir meldet sich innert eines Arbeitstages persönlich. Das Erstgespräch ist kostenlos und unverbindlich.",
    form: "Projektanfrage",
  },
  fr: {
    eyebrow: "Contact",
    title: "Parlez-nous de votre projet.",
    lead: "Formulaire, WhatsApp ou téléphone : Ferhat Demir vous répond personnellement sous un jour ouvrable. Le premier entretien est gratuit et sans engagement.",
    form: "Demande de projet",
  },
};

export function ContactSection({ locale, id }: { locale: Locale; id?: string }) {
  const d = getDict(locale);
  const c = contactCopy[locale];
  return (
    <section id={id} aria-labelledby="contact-title" className="stage-night bg-noise section-y scroll-mt-20 text-white">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow-light mb-5">{c.eyebrow}</p>
          <h2 id="contact-title" className="h-display">
            {c.title}
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-white/75">{c.lead}</p>
          <ContactList locale={locale} hours dark className="mt-10" />
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[1.25rem] bg-white p-5 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] sm:p-9">
            <p className="label mb-6">{c.form}</p>
            <LeadForm locale={locale} t={d.form} thanksHref={href(locale, "thanks")} privacyHref={href(locale, "legal:datenschutz")} source="home" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Regionen */

const regionCopy = {
  de: { title: "Webnova in Ihrer Region", lead: "Webnova arbeitet für KMU in der ganzen Schweiz, persönlich per Video und bei Bedarf vor Ort. Büro:", label: (n: string) => `Webdesign ${n}` },
  fr: { title: "Webnova dans votre région", lead: "Webnova travaille pour les PME dans toute la Suisse, en visio et sur place si nécessaire. Bureau :", label: (n: string) => `Site internet ${n}` },
};

/** Compact list of the region pages: keeps the internal links to the city pages that bring clicks today. */
export function RegionLinks({ locale }: { locale: Locale }) {
  const c = regionCopy[locale];
  const list = [...cities.filter((x) => x.priority === "A"), ...cities.filter((x) => x.priority !== "A")].filter((x) => hasRoute(`city:${x.key}`));
  return (
    <section aria-labelledby="regions-title" className="border-t border-line py-16 md:py-20">
      <div className="container-x grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="regions-title" className="font-display text-[22px] font-semibold tracking-[-0.01em]">
            {c.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
            {c.lead} {site.address.street}, {site.address.zip} {site.address.city}.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[15px] lg:col-span-8">
          {list.map((x) => (
            <li key={x.key}>
              <Link href={href(locale, `city:${x.key}`)} className="text-ink-soft underline decoration-line underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent">
                {c.label(x.content[locale].name)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
