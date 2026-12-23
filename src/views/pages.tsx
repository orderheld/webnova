import { ButtonLink } from "@/components/button";
import { ContactPerson, CtaBand, FeatureGrid, HeroCtas, PageHero, Prose, TrustList } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { ContactList, PortraitCard } from "@/components/editorial";
import { LeadForm } from "@/components/lead-form";
import { ReferenceTeaserCard } from "@/components/reference-card";
import { Browser, Phone, shots } from "@/components/home/devices";
import { WorkSection } from "@/components/home/work";
import { references } from "@/content/references";
import { legal } from "@/content/legal";
import type { Locale } from "@/content/types";
import { getDict } from "@/i18n/dict";
import { href } from "@/lib/routes";
import { JsonLd, breadcrumbLd, orgId } from "@/lib/seo";
import { referencesOnRequest, site, whatsappLink } from "@/lib/site";

export function AboutPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: d.common.home, url: href(locale, "home") }, { name: d.nav.about, url: href(locale, "about") }])} />
      <PageHero
        eyebrow={d.pages.aboutEyebrow}
        title={d.pages.aboutH1}
        lead={d.pages.aboutLead}
        crumbs={[{ name: d.common.home, url: href(locale, "home") }, { name: d.nav.about }]}
        aside={<PortraitCard locale={locale} priority className="mx-auto max-w-[380px]" />}
      >
        <HeroCtas locale={locale} />
      </PageHero>
      <section className="container-x grid gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Prose sections={d.pages.aboutSections} />
        </div>
        <aside className="lg:col-span-4">
          <div className="sticky top-28 border-t-2 border-accent pt-7">
            <ContactPerson locale={locale} />
            <ul className="mt-7 space-y-4 border-t border-line pt-7 text-[16px]">
              {d.home.why.map((w) => (
                <li key={w.title} className="flex gap-3">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-bright" strokeWidth={2.6} />
                  <span>{w.title}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href={href(locale, "request")} className="mt-8 w-full">
              {d.nav.cta}
            </ButtonLink>
            <ButtonLink href={href(locale, "contact")} variant="ghost" arrow={false} className="mt-3 w-full">
              {d.nav.contact}
            </ButtonLink>
          </div>
        </aside>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}

export function ReferencesPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  if (referencesOnRequest) return <ReferencesOnRequest locale={locale} />;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: d.common.home, url: href(locale, "home") }, { name: d.nav.references, url: href(locale, "references") }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: d.pages.referencesMetaTitle,
          itemListElement: references.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: r.name,
            url: `${site.url}${href(locale, `reference:${r.key}`)}`,
          })),
        }}
      />
      <PageHero
        eyebrow={d.nav.references}
        title={d.pages.referencesH1}
        lead={d.pages.referencesLead}
        crumbs={[{ name: d.common.home, url: href(locale, "home") }, { name: d.nav.references }]}
      >
        <HeroCtas locale={locale} />
      </PageHero>
      <WorkSection locale={locale} layout="large" head={false} allLink={false} />
      <CtaBand locale={locale} />
    </>
  );
}

/**
 * Which teaser cards span two columns so every row is full: on two columns the first card when the count is odd,
 * on three columns the first and, if needed, the second to last (seven cards: 2+1, 1+1+1, 2+1).
 */
function teaserSpan(i: number, n: number): { md: boolean; lg: boolean } {
  const extra = (3 - (n % 3)) % 3;
  return { md: n % 2 === 1 && i === 0, lg: (extra >= 1 && i === 0) || (extra === 2 && i === n - 2) };
}

/** References on request: blurred previews without names, and the way to ask for them. */
function ReferencesOnRequest({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const p = d.pages;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: d.common.home, url: href(locale, "home") }, { name: d.nav.references, url: href(locale, "references") }])} />
      <PageHero
        eyebrow={d.nav.references}
        title={p.referencesRequestH1}
        lead={p.referencesRequestLead}
        crumbs={[{ name: d.common.home, url: href(locale, "home") }, { name: d.nav.references }]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={href(locale, "contact")} variant="accent">{p.referencesRequestCta}</ButtonLink>
          <ButtonLink href={whatsappLink(locale, p.referencesRequestWhatsapp)} variant="ghostLight" arrow={false} icon="chat">
            WhatsApp
          </ButtonLink>
        </div>
      </PageHero>
      <section className="container-x relative z-10 -mt-10 grid gap-5 pb-24 md:grid-cols-2 lg:grid-cols-3">
        {/* Neutral React keys: keys end up in the page payload, client names must not. */}
        {references.map((r, i) => {
          const span = teaserSpan(i, references.length);
          return (
            <ReferenceTeaserCard
              key={r.teaserImage ?? i}
              r={r}
              locale={locale}
              badge={p.referencesRequestBadge}
              priority={i < 2}
              wide={span.lg}
              className={`${span.md ? "md:col-span-2" : ""} ${span.lg ? "lg:col-span-2" : "lg:col-span-1"}`}
            />
          );
        })}
      </section>
      <CtaBand locale={locale} />
    </>
  );
}

const refText = {
  de: { challenge: "Ausgangslage", solution: "Unsere Lösung", highlights: "Was das Projekt ausmacht", scope: "Leistungen", more: "Weitere Projekte", all: "Alle Referenzen" },
  fr: { challenge: "Point de départ", solution: "Notre solution", highlights: "Ce qui fait ce projet", scope: "Prestations", more: "Autres projets", all: "Toutes les références" },
};

export function ReferencePage({ locale, refKey }: { locale: Locale; refKey: string }) {
  const d = getDict(locale);
  const t = refText[locale];
  const r = references.find((x) => x.key === refKey)!;
  const c = r.content[locale];
  const url = href(locale, `reference:${r.key}`);
  const crumbs = [
    { name: d.common.home, url: href(locale, "home") },
    { name: d.nav.references, url: href(locale, "references") },
    { name: r.name, url },
  ];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${r.name}: ${c.industry}`,
          description: c.summary,
          url: `${site.url}${url}`,
          inLanguage: locale === "de" ? "de-CH" : "fr-CH",
          creator: { "@id": orgId },
          about: { "@type": "Organization", name: r.name, url: `https://${r.domain}` },
          keywords: c.scope.join(", "),
          ...(r.image && { image: `${site.url}${r.image}` }),
        }}
      />
      <PageHero
        eyebrow={[c.industry, c.place].filter(Boolean).join(" · ")}
        title={r.name}
        lead={c.summary}
        crumbs={[crumbs[0], crumbs[1], { name: r.name }]}
      />
      <section className="bg-bg-2">
        <div className="container-x relative pb-20 pt-14 md:pb-28 md:pt-20">
          <div className="relative pr-[10%] lg:pr-[14%]">
            <Browser
              src={shots(r.key).desktop}
              alt={`${r.name} ${locale === "de" ? "auf dem Computer" : "sur ordinateur"}`}
              domain={r.domain}
              priority
              sizes="(min-width: 1240px) 1000px, 90vw"
            />
            <div className="absolute -bottom-10 right-0 w-[20%] max-w-[210px]">
              <Phone src={shots(r.key).mobile} alt={`${r.name} ${locale === "de" ? "auf dem Handy" : "sur mobile"}`} sizes="(min-width: 1024px) 210px, 20vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <div>
            <p className="eyebrow mb-4">{t.challenge}</p>
            <p className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold leading-snug tracking-[-0.01em]">{c.challenge}</p>
          </div>
          <div>
            <p className="eyebrow mb-4">{t.solution}</p>
            <div className="space-y-5 text-[17px] leading-[1.75] text-ink-soft">
              {c.solution.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
        <aside className="lg:col-span-4">
          <div className="sticky top-28 border-t-2 border-accent pt-7">
            <p className="eyebrow">{t.scope}</p>
            <ul className="mt-4">
              {c.scope.map((s) => (
                <li key={s} className="flex items-start gap-3 border-b border-ink/10 py-3 text-[15px]">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-bright" strokeWidth={2.6} />
                  {s}
                </li>
              ))}
            </ul>
            <ButtonLink href={href(locale, "request")} className="mt-8">
              {d.nav.cta}
            </ButtonLink>
            <p className="mt-3 text-[13px] text-muted">{d.common.free}</p>
          </div>
        </aside>
      </section>

      <section className="container-x pb-20">
        <h2 className="h-section mb-10">{t.highlights}</h2>
        <FeatureGrid items={c.highlights} />
      </section>

      <section className="border-t border-line">
        <div className="container-x flex flex-wrap items-end justify-between gap-6 pt-20 md:pt-28">
          <h2 className="h-section">{t.more}</h2>
          <ButtonLink href={href(locale, "references")} variant="ghost">
            {t.all}
          </ButtonLink>
        </div>
        <WorkSection locale={locale} layout="grid" exclude={r.key} head={false} allLink={false} />
      </section>
      <CtaBand locale={locale} />
    </>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const mapsHref =
    site.google.maps ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Webnova ${site.address.street} ${site.address.zip} ${site.address.city}`)}`;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: d.common.home, url: href(locale, "home") }, { name: d.nav.contact, url: href(locale, "contact") }])} />
      <PageHero
        eyebrow={d.pages.contactEyebrow}
        title={d.pages.contactH1}
        lead={d.pages.contactLead}
        crumbs={[{ name: d.common.home, url: href(locale, "home") }, { name: d.nav.contact }]}
        aside={<PortraitCard locale={locale} priority className="mx-auto max-w-[340px]" />}
      />
      <section className="container-x grid gap-12 pb-24 pt-14 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker mb-8">{d.nav.contact}</p>
          <ContactPerson locale={locale} />
          <TrustList locale={locale} className="mb-8 mt-6" />
          <ContactList locale={locale} hours />
          {/* With a profile link the address in the list above already links to Google Maps. */}
          {!site.google.maps && (
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="link-arrow mt-6 text-[14px]">
              {d.pages.openInMaps} <Icon name="arrow" className="h-4 w-4 -rotate-45" />
            </a>
          )}
          {site.google.review && (
            <ButtonLink href={site.google.review} variant="ghost" arrow={false} className="mt-6 w-full">
              {d.pages.reviewOnGoogle}
            </ButtonLink>
          )}
        </div>
        <div className="lg:col-span-7">
          <LeadForm
            locale={locale}
            t={d.form}
            thanksHref={href(locale, "thanks")}
            privacyHref={href(locale, "legal:datenschutz")}
            source="kontakt"
          />
        </div>
      </section>
    </>
  );
}

export function RequestPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <section className="surface-tint relative isolate overflow-hidden border-b border-line">
      <div className="container-x grid gap-10 pb-20 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-24">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-6">
            {d.common.free}
          </p>
          <h1 className="display text-[clamp(2.4rem,5vw,4rem)]">{d.form.title}</h1>
          <p className="mt-6 text-[18px] leading-relaxed text-ink-soft">{d.form.lead}</p>
          <TrustList locale={locale} className="mt-8" />
          <div className="mt-10 hidden border-t border-line pt-8 lg:block">
            <ContactPerson locale={locale} />
            <div className="mt-5 space-y-2.5 text-[15px] text-ink-soft">
              <a href={site.phoneHref} className="flex items-center gap-3 transition-colors hover:text-accent">
                <Icon name="phone" className="h-4 w-4 text-bright" /> {site.phone}
              </a>
              <a href={whatsappLink(locale)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-accent">
                <Icon name="chat" className="h-4 w-4 text-bright" /> WhatsApp
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-accent">
                <Icon name="mail" className="h-4 w-4 text-bright" /> {site.email}
              </a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <LeadForm locale={locale} t={d.form} thanksHref={href(locale, "thanks")} privacyHref={href(locale, "legal:datenschutz")} />
          <div className="mt-8 border-t border-line pt-8 lg:hidden">
            <ContactPerson locale={locale} />
            <div className="mt-5 flex flex-wrap gap-2">
              <ButtonLink href={site.phoneHref} variant="ghost" arrow={false} icon="phone">{site.phone}</ButtonLink>
              <ButtonLink href={whatsappLink(locale)} variant="ghost" arrow={false} icon="chat">WhatsApp</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const nextSteps = {
  de: {
    title: "So geht es weiter",
    steps: [
      { title: "Wir sehen uns Ihre Angaben an", text: "Ihre Anfrage geht direkt an Ferhat Demir, Ihren persönlichen Ansprechpartner." },
      { title: "Persönliche Antwort", text: "Innert eines Arbeitstages melden wir uns, so wie Sie es gewünscht haben." },
      { title: "Kostenloses Erstgespräch", text: "Wir klären Ziele und Umfang. Danach erhalten Sie eine transparente Offerte." },
    ],
    meanwhile: "In der Zwischenzeit",
  },
  fr: {
    title: "La suite",
    steps: [
      { title: "Nous examinons vos informations", text: "Votre demande arrive directement chez Ferhat Demir, votre interlocuteur personnel." },
      { title: "Réponse personnelle", text: "Nous vous répondons sous un jour ouvrable, par le moyen que vous avez choisi." },
      { title: "Premier entretien gratuit", text: "Nous clarifions vos objectifs et l'envergure du projet. Vous recevez ensuite un devis transparent." },
    ],
    meanwhile: "En attendant",
  },
};

export function ThanksPage({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = nextSteps[locale];
  return (
    <section className="surface-tint relative isolate overflow-hidden border-b border-line">
      <div className="container-x py-20 md:py-28">
        <span className="mb-8 grid h-16 w-16 animate-pop place-items-center rounded-full bg-accent text-white shadow-lift">
          <Icon name="check" className="h-8 w-8" strokeWidth={2.6} />
        </span>
        <h1 className="display max-w-3xl text-[clamp(2.4rem,6vw,4.4rem)]">{d.thanks.title}</h1>
        <p className="mt-6 max-w-xl text-[19px] leading-relaxed text-ink-soft">{d.thanks.text}</p>

        <h2 className="eyebrow mb-5 mt-14">{t.title}</h2>
        <ol className="grid max-w-5xl gap-x-10 gap-y-8 md:grid-cols-3">
          {t.steps.map((s, n) => (
            <li key={s.title} className="border-t border-ink/15 pt-6">
              <span className="font-display text-[15px] font-semibold tabular-nums text-bright">{String(n + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-[18px] font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <ButtonLink href={href(locale, "home")}>{d.thanks.back}</ButtonLink>
          <ButtonLink href={href(locale, "guides")} variant="ghost" arrow={false}>
            {t.meanwhile}: {d.nav.guides}
          </ButtonLink>
          {site.social.map((s) => (
            <ButtonLink key={s.name} href={s.url} variant="ghost" arrow={false} icon={s.icon}>
              {s.name}
            </ButtonLink>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LegalPage({ locale, legalKey }: { locale: Locale; legalKey: keyof typeof legal }) {
  const d = getDict(locale);
  const l = legal[legalKey][locale];
  return (
    <>
      <PageHero title={l.title} crumbs={[{ name: d.common.home, url: href(locale, "home") }, { name: l.title }]} />
      <section className="container-x pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="max-w-3xl">
          <Prose sections={l.sections} />
        </div>
      </section>
    </>
  );
}
