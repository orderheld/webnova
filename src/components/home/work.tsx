import Link from "next/link";
import { references, type Reference } from "@/content/references";
import type { Locale } from "@/content/types";
import { hasRoute, href } from "@/lib/routes";
import { Icon } from "../icons";
import { Browser, Phone, shots } from "./devices";

const t = {
  de: {
    eyebrow: "Projekte",
    title: "Webseiten, die im Alltag arbeiten.",
    lead: "Vom Coiffeur mit Online-Buchung bis zur Bestellplattform für Restaurants: jede Seite individuell gestaltet und programmiert, ohne Baukasten. Alle Projekte sind live.",
    more: "Projekt ansehen",
    all: "Alle Projekte",
    desk: (n: string) => `${n} auf dem Computer`,
    mob: (n: string) => `${n} auf dem Handy`,
  },
  fr: {
    eyebrow: "Projets",
    title: "Des sites qui travaillent au quotidien.",
    lead: "Du coiffeur avec réservation en ligne à la plateforme de commande pour restaurants : chaque site conçu et programmé sur mesure, sans constructeur. Tous les projets sont en ligne.",
    more: "Voir le projet",
    all: "Tous les projets",
    desk: (n: string) => `${n} sur ordinateur`,
    mob: (n: string) => `${n} sur mobile`,
  },
};

function ProjectLink({ r, locale, label }: { r: Reference; locale: Locale; label: string }) {
  const id = `reference:${r.key}`;
  if (!hasRoute(id)) return null;
  return (
    <Link href={href(locale, id)} className="link-arrow group mt-6">
      {label}
      <span className="sr-only">: {r.name}</span>
      <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/**
 * All public projects with real screenshots (Ferhat 2026-12-23: «Referenzen zeigen, und zwar alle»). The first two
 * as large alternating rows, the rest two per row. Everything stacks on phones, nothing scrolls sideways.
 */
export function WorkSection({
  locale,
  id,
  layout = "mixed",
  exclude,
  head = true,
  title,
  allLink = true,
}: {
  locale: Locale;
  id?: string;
  /** mixed: two large rows, then two per row (home). large: every project as a large row (overview). grid: two per row (project pages). */
  layout?: "mixed" | "large" | "grid";
  exclude?: string;
  head?: boolean;
  title?: string;
  allLink?: boolean;
}) {
  const c = t[locale];
  const list = references.filter((r) => r.key !== exclude);
  const cut = layout === "large" ? list.length : layout === "grid" ? 0 : 2;
  const featured = list.slice(0, cut);
  const rest = list.slice(cut);
  return (
    <section id={id} aria-labelledby={head ? "work-title" : undefined} className={`scroll-mt-20 ${head ? "section-y" : "pb-24 pt-16 md:pb-32 md:pt-24"}`}>
      <div className="container-x">
        {head && (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">{c.eyebrow}</p>
            <h2 id="work-title" className="h-display">
              {title ?? c.title}
            </h2>
          </div>
          <p className="lead lg:col-span-5 lg:pb-2">{c.lead}</p>
        </div>
        )}

        {featured.length > 0 && (
        <ol className={`space-y-24 md:space-y-32 ${head ? "mt-16 md:mt-24" : ""}`}>
          {featured.map((r, i) => {
            const s = shots(r.key);
            const x = r.content[locale];
            const flip = i % 2 === 1;
            return (
              <li key={r.key} className="reveal grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className={`relative lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
                  <div className={flip ? "pr-[12%]" : "pl-[12%]"}>
                    <Browser src={s.desktop} alt={c.desk(r.name)} domain={r.domain} sizes="(min-width: 1024px) 720px, 88vw" />
                  </div>
                  <div className={`absolute -bottom-8 w-[22%] max-w-[170px] ${flip ? "right-0" : "left-0"}`}>
                    <Phone src={s.mobile} alt={c.mob(r.name)} sizes="(min-width: 1024px) 170px, 22vw" />
                  </div>
                </div>
                <div className={`pt-6 lg:col-span-4 lg:pt-0 ${flip ? "lg:order-1" : ""}`}>
                  <p className="font-display text-[14px] font-medium tabular-nums text-bright">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{r.name}</h3>
                  <p className="meta mt-2">
                    {x.industry}
                    {x.place ? ` · ${x.place}` : ""}
                  </p>
                  <p className="mt-5 text-[16px] leading-relaxed text-ink-soft">{x.summary}</p>
                  <p className="mt-5 text-[14px] leading-relaxed text-muted">{x.scope.join(" · ")}</p>
                  <ProjectLink r={r} locale={locale} label={c.more} />
                </div>
              </li>
            );
          })}
        </ol>
        )}

        {rest.length > 0 && (
        <ol className={`grid gap-x-10 gap-y-20 md:grid-cols-2 ${featured.length ? "mt-24 md:mt-32" : head ? "mt-16 md:mt-20" : ""}`}>
          {rest.map((r, i) => {
            const s = shots(r.key);
            const x = r.content[locale];
            return (
              <li key={r.key} className="reveal">
                <div className="relative pr-[16%]">
                  <Browser src={s.desktop} alt={c.desk(r.name)} domain={r.domain} sizes="(min-width: 768px) 520px, 80vw" />
                  <div className="absolute -bottom-6 right-0 w-[24%] max-w-[130px]">
                    <Phone src={s.mobile} alt={c.mob(r.name)} sizes="(min-width: 768px) 130px, 24vw" />
                  </div>
                </div>
                <div className="mt-10 max-w-[30rem]">
                  <p className="font-display text-[14px] font-medium tabular-nums text-bright">{String(i + cut + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-[clamp(1.4rem,2vw,1.7rem)] font-semibold leading-[1.15] tracking-[-0.015em]">{r.name}</h3>
                  <p className="meta mt-1.5">
                    {x.industry}
                    {x.place ? ` · ${x.place}` : ""}
                  </p>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">{x.summary}</p>
                  <ProjectLink r={r} locale={locale} label={c.more} />
                </div>
              </li>
            );
          })}
        </ol>
        )}

        {allLink && hasRoute("references") && (
          <div className="mt-20 border-t border-line pt-8">
            <Link href={href(locale, "references")} className="link-arrow group">
              {c.all}
              <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
